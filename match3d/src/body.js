// Player bodies: shared mesh data, one unique face/build per player, and the pose blender.
import * as THREE from "three";

const TA = { pos: Int16Array, delta: Int16Array, uv: Uint16Array, si: Uint8Array, sw: Uint8Array, mask: Uint8Array, pid: Uint16Array, q: Int16Array, hip: Int16Array };
const TAU = Math.PI * 2;
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// ---- tiny quaternion helpers on flat arrays (xyzw)
function qmul(o, oi, a, ai, b, bi) {
  const ax = a[ai], ay = a[ai + 1], az = a[ai + 2], aw = a[ai + 3], bx = b[bi], by = b[bi + 1], bz = b[bi + 2], bw = b[bi + 3];
  o[oi] = aw * bx + ax * bw + ay * bz - az * by; o[oi + 1] = aw * by - ax * bz + ay * bw + az * bx;
  o[oi + 2] = aw * bz + ax * by - ay * bx + az * bw; o[oi + 3] = aw * bw - ax * bx - ay * by - az * bz;
}
const Q = new Float32Array(4);
function axisAngle(x, y, z, a) { const s = Math.sin(a / 2); Q[0] = x * s; Q[1] = y * s; Q[2] = z * s; Q[3] = Math.cos(a / 2); return Q; }

export class BodyKit {
  constructor(data) {
    const bin = Uint8Array.from(atob(data.bin), (c) => c.charCodeAt(0)).buffer, m = data.meta;
    const get = (k, [o, n]) => new TA[k](bin, o, n);
    this.bones = m.bones; this.parents = m.parents; this.shapes = m.shapes; this.NB = m.bones.length;
    this.b = Object.fromEntries(m.bones.map((b, i) => [b, i]));
    this.heads = Float32Array.from(m.heads.flat());
    this.parts = {};
    for (const [name, p] of Object.entries(m.parts)) {
      const q = {}; for (const k of ["pos", "delta", "uv", "si", "sw", "mask", "pid"]) q[k] = get(k, p[k]);
      q.n = p.n; q.lod = p.idx.map(([o, n]) => new THREE.BufferAttribute(new Uint16Array(bin, o, n), 1));
      q.attr = { uv: new THREE.BufferAttribute(q.uv, 2, true), skinIndex: new THREE.BufferAttribute(q.si, 4), skinWeight: new THREE.BufferAttribute(q.sw, 4, true), aMask: new THREE.BufferAttribute(q.mask, 4, true) };
      this.parts[name] = q;
    }
    this.clips = {};
    for (const [name, c] of Object.entries(m.clips))
      this.clips[name] = { ...c, q: Float32Array.from(get("q", c.q), (v) => v / 32767), hip: Float32Array.from(get("hip", c.hip), (v) => v / 10000) };
    this.tex = data.tex;
    // mirrored copies so left-footed players really kick with the left foot
    for (const k of Object.keys(this.clips)) if (k.startsWith("kick") || k === "side") this.clips[k + "L"] = this.mirror(this.clips[k]);
  }
  async loadTextures(renderer) {
    const L = new THREE.TextureLoader(), an = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    const t = async (src, srgb) => { const x = await L.loadAsync(src); x.flipY = false; x.anisotropy = an; if (srgb) x.colorSpace = THREE.SRGBColorSpace; return x; };
    this.skinTex = await Promise.all(this.tex.skin.map((s) => t(s, true)));
    this.hairTex = await t(this.tex.hair, true); this.clothN = await t(this.tex.clothN, false); this.clothAO = (await L.loadAsync(this.tex.clothAO)).image;
  }
  mirror(c) {
    const n = this.NB, q = new Float32Array(c.q.length), hip = c.hip.slice();
    const sw = this.bones.map((b, i) => (/[LR]$/.test(b) ? this.b[b.slice(0, -1) + (b.endsWith("L") ? "R" : "L")] : i));
    for (let f = 0; f < c.n; f++) {
      hip[f * 3] *= -1;
      for (let i = 0; i < n; i++) { const a = (f * n + i) * 4, s = (f * n + sw[i]) * 4; q[a] = c.q[s]; q[a + 1] = -c.q[s + 1]; q[a + 2] = -c.q[s + 2]; q[a + 3] = c.q[s + 3]; }
    }
    return { ...c, q, hip, foot: "L" };
  }
  sample(c, t, pose) { // writes clip c at time t into pose.q / pose.hip
    const n = this.NB * 4; let f = t * c.fps;
    f = c.loop ? ((f % c.n) + c.n) % c.n : clamp(f, 0, c.n - 1);
    const a = Math.floor(f), b = c.loop ? (a + 1) % c.n : Math.min(a + 1, c.n - 1), u = f - a, q = c.q, o = pose.q, A = a * n, B = b * n;
    for (let i = 0; i < n; i += 4) {
      const d = q[A + i] * q[B + i] + q[A + i + 1] * q[B + i + 1] + q[A + i + 2] * q[B + i + 2] + q[A + i + 3] * q[B + i + 3], v = d < 0 ? -u : u;
      for (let k = 0; k < 4; k++) o[i + k] = q[A + i + k] * (1 - u) + q[B + i + k] * v;
      norm(o, i);
    }
    for (let k = 0; k < 3; k++) pose.hip[k] = c.hip[a * 3 + k] * (1 - u) + c.hip[b * 3 + k] * u;
  }
  geometry(name, w) { // blend the shape deltas and rebuild smooth normals across uv seams
    const p = this.parts[name], n = p.n, S = p.delta.length / (n * 3), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), acc = new Float32Array((Math.max(...p.pid) + 1) * 3);
    const ws = this.shapes.map((s) => (w[s] || 0) / 100000);
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { let v = p.pos[i * 3 + k] / 16000; for (let s = 0; s < S; s++) if (ws[s]) v += ws[s] * p.delta[(i * S + s) * 3 + k]; pos[i * 3 + k] = v; }
    const ix = p.lod[0].array;
    for (let i = 0; i < ix.length; i += 3) {
      const a = ix[i] * 3, b = ix[i + 1] * 3, c = ix[i + 2] * 3, ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2], vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      for (const v of [ix[i], ix[i + 1], ix[i + 2]]) { const g = p.pid[v] * 3; acc[g] += nx; acc[g + 1] += ny; acc[g + 2] += nz; }
    }
    for (let i = 0; i < n; i++) { const g = p.pid[i] * 3, l = Math.hypot(acc[g], acc[g + 1], acc[g + 2]) || 1; for (let k = 0; k < 3; k++) nor[i * 3 + k] = acc[g + k] / l; }
    const P = new THREE.BufferAttribute(pos, 3), N = new THREE.BufferAttribute(nor, 3);
    return p.lod.map((ixa) => { const g = new THREE.BufferGeometry(); g.setIndex(ixa); g.setAttribute("position", P); g.setAttribute("normal", N); for (const k in p.attr) g.setAttribute(k, p.attr[k]); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.6); return g; });
  }
  createPlayer(look, kitTexture) { return new PlayerModel(this, look, kitTexture); }
}
function norm(o, i) { const l = 1 / (Math.hypot(o[i], o[i + 1], o[i + 2], o[i + 3]) || 1); o[i] *= l; o[i + 1] *= l; o[i + 2] *= l; o[i + 3] *= l; }

export class Pose {
  constructor(kit) { this.kit = kit; this.q = new Float32Array(kit.NB * 4); this.hip = new Float32Array(3); this.w = new Float32Array(kit.NB * 4); this.p = new Float32Array(kit.NB * 3); }
  blend(src, a, mask) { // move this pose towards src by a (optionally per bone)
    const q = this.q, s = src.q;
    for (let i = 0, b = 0; i < q.length; i += 4, b++) {
      const k = mask ? a * mask[b] : a; if (k <= 0) continue;
      const d = q[i] * s[i] + q[i + 1] * s[i + 1] + q[i + 2] * s[i + 2] + q[i + 3] * s[i + 3], e = d < 0 ? -k : k;
      for (let j = 0; j < 4; j++) q[i + j] = q[i + j] * (1 - k) + s[i + j] * e;
      norm(q, i);
    }
    const h = mask ? a * mask[0] : a; for (let j = 0; j < 3; j++) this.hip[j] += (src.hip[j] - this.hip[j]) * h;
  }
  turn(bone, x, y, z, ang, world) { // extra rotation of one bone; world=true rotates in the parent frame
    if (Math.abs(ang) < 1e-4) return; const i = bone * 4; axisAngle(x, y, z, ang); const t = turn_;
    if (world) qmul(t, 0, Q, 0, this.q, i); else qmul(t, 0, this.q, i, Q, 0);
    for (let k = 0; k < 4; k++) this.q[i + k] = t[k];
  }
  solve() { // forward kinematics -> world rotation and joint position per bone (model space)
    const { parents, heads, NB } = this.kit, { q, w, p } = this;
    for (let b = 0; b < NB; b++) {
      const P = parents[b], i = b * 4, j = b * 3;
      if (P < 0) { for (let k = 0; k < 4; k++) w[i + k] = q[i + k]; for (let k = 0; k < 3; k++) p[j + k] = this.hip[k]; continue; }
      const a = P * 4, x = w[a], y = w[a + 1], z = w[a + 2], s = w[a + 3], vx = heads[j] - heads[P * 3], vy = heads[j + 1] - heads[P * 3 + 1], vz = heads[j + 2] - heads[P * 3 + 2];
      const tx = 2 * (y * vz - z * vy), ty = 2 * (z * vx - x * vz), tz = 2 * (x * vy - y * vx);
      p[j] = p[P * 3] + vx + s * tx + y * tz - z * ty; p[j + 1] = p[P * 3 + 1] + vy + s * ty + z * tx - x * tz; p[j + 2] = p[P * 3 + 2] + vz + s * tz + x * ty - y * tx;
      qmul(w, i, w, a, q, i);
    }
  }
  write(m) { // bone matrices for the skinning shader
    const { heads, NB } = this.kit, { w, p } = this;
    for (let b = 0; b < NB; b++) {
      const i = b * 4, j = b * 3, o = b * 16, x = w[i], y = w[i + 1], z = w[i + 2], s = w[i + 3];
      const a = 1 - 2 * (y * y + z * z), d = 2 * (x * y + z * s), g = 2 * (x * z - y * s), c = 2 * (x * y - z * s), e = 1 - 2 * (x * x + z * z), h = 2 * (y * z + x * s), f = 2 * (x * z + y * s), k = 2 * (y * z - x * s), l = 1 - 2 * (x * x + y * y);
      const hx = heads[j], hy = heads[j + 1], hz = heads[j + 2];
      m[o] = a; m[o + 1] = d; m[o + 2] = g; m[o + 3] = 0; m[o + 4] = c; m[o + 5] = e; m[o + 6] = h; m[o + 7] = 0; m[o + 8] = f; m[o + 9] = k; m[o + 10] = l; m[o + 11] = 0;
      m[o + 12] = p[j] - (a * hx + c * hy + f * hz); m[o + 13] = p[j + 1] - (d * hx + e * hy + k * hz); m[o + 14] = p[j + 2] - (g * hx + h * hy + l * hz); m[o + 15] = 1;
    }
  }
}
const turn_ = new Float32Array(4);

// ---- keeping a foot where it is planted: bends the knee and swings the leg so that the ankle reaches (x,y,z); the foot keeps its own angle to the ground
const V = (a, i) => [a[i], a[i + 1], a[i + 2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = (a) => Math.sqrt(dot(a, a));
const rotv = (q, v) => { const [x, y, z, w] = q, t = [2 * (y * v[2] - z * v[1]), 2 * (z * v[0] - x * v[2]), 2 * (x * v[1] - y * v[0])]; return [v[0] + w * t[0] + y * t[2] - z * t[1], v[1] + w * t[1] + z * t[0] - x * t[2], v[2] + w * t[2] + x * t[1] - y * t[0]]; };
const mul = (a, b) => { const o = [0, 0, 0, 1]; qmul(o, 0, a, 0, b, 0); return o; }, conj = (q) => [-q[0], -q[1], -q[2], q[3]], about = (n, a) => { const l = len(n) || 1, s = Math.sin(a / 2) / l; return [n[0] * s, n[1] * s, n[2] * s, Math.cos(a / 2)]; }, Q4 = (a, i) => [a[i], a[i + 1], a[i + 2], a[i + 3]];
const near4 = (a, b, k) => { const s = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3] < 0 ? -k : k, o = a.map((v, i) => v * (1 - k) + b[i] * s), l = Math.hypot(...o); return o.map((v) => v / l); }, mix3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), bez = (a, b, c, u) => a.map((v, i) => v * (1 - u) * (1 - u) + 2 * b[i] * u * (1 - u) + c[i] * u * u);
function legTo(P, thigh, shin, foot, target, footQ) {
  const { w, p, q } = P, H = V(p, thigh * 3), K = V(p, shin * 3), A = V(p, foot * 3), a = sub(K, H), b = sub(A, K), l1 = len(a), l2 = len(b), T = sub(target, H), d = Math.min(len(T), (l1 + l2) * 0.997), n = cross(a, b), bend = Math.acos(clamp(dot(a, b) / (l1 * l2), -1, 1)), want = Math.PI - Math.acos(clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1));
  const R = about(len(n) > 1e-4 ? n : [1, 0, 0], want - bend), leg = sub([K[0] + 0, K[1], K[2]], H), b2 = rotv(R, b), r = [leg[0] + b2[0], leg[1] + b2[1], leg[2] + b2[2]], ax = cross(r, T), S = about(len(ax) > 1e-6 ? ax : [1, 0, 0], Math.atan2(len(ax), dot(r, T)));
  const wt = mul(S, Q4(w, thigh * 4)), ws = mul(S, mul(R, Q4(w, shin * 4))), par = Q4(w, P.kit.parents[thigh] * 4), put = (o, i) => { q[i] = o[0]; q[i + 1] = o[1]; q[i + 2] = o[2]; q[i + 3] = o[3]; };
  put(mul(conj(par), wt), thigh * 4); put(mul(conj(wt), ws), shin * 4); put(mul(conj(ws), footQ), foot * 4);
}

// ---- ways to strike a ball. out: toes turned out (1.3 is the inside of the foot), toe: toes pointing down (laces), at: where on the foot, bs/bh: swing back and up, ft/fh: follow-through forward and up, cross: across the body, lean: trunk forward, tilt: trunk away from the leg
const STRIKE = {
  side: { out: 1.15, toe: 0.02, at: 0.42, bs: 0.36, bh: 0.16, ft: 0.4, fh: 0.16, cross: 0.05, lean: 0.12, tilt: 0.05 },
  drive: { out: 0.22, toe: 0.72, at: 0.5, bs: 0.62, bh: 0.5, ft: 0.66, fh: 0.46, cross: 0.12, lean: 0.2, tilt: 0.15 },
  finesse: { out: 0.8, toe: 0.2, at: 0.45, bs: 0.5, bh: 0.32, ft: 0.52, fh: 0.36, cross: 0.34, lean: 0.06, tilt: 0.17 },
  loft: { out: 0.45, toe: 0.42, at: 0.55, bs: 0.6, bh: 0.42, ft: 0.62, fh: 0.62, cross: 0.16, lean: -0.1, tilt: 0.16 },
  heel: { heel: 1, out: 0, toe: 0, at: 0, bs: 0.3, bh: 0.12, ft: 0.3, fh: 0.14, cross: 0, lean: 0.12, tilt: 0.05 },
};

// ---- materials
// soft light around the edges: skin lets light through, cloth has a fine fuzz. Without it bodies look like plastic
const RIM = (k) => `{ float rim=1.-saturate(dot(normal,normalize(vViewPosition))); outgoingLight+=diffuseColor.rgb*rim*rim*rim*${k}; }\n#include <opaque_fragment>`;
const skinCompile = (u) => (s) => {
  Object.assign(s.uniforms, u);
  s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aMask; varying vec4 vMask;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvMask=aMask;\ntransformed+=normal*uGlove.a*aMask.z*.006+normal*uSleeve.a*aMask.w*.008;").replace("void main() {", "uniform vec4 uGlove; uniform vec4 uSleeve; varying vec3 vP;\nvoid main() { vP=position;");
  s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec4 vMask; uniform vec3 uTint; uniform vec4 uBeard; uniform vec4 uScalp; uniform vec4 uGlove; uniform vec4 uSleeve; uniform float uCut; uniform vec3 uIris; varying vec3 vP;")
    .replace("#include <map_fragment>", `#include <map_fragment>
      vec2 ey=(vMapUv-vec2(.18,.10))*4.; float eye=step(0.,ey.x)*step(ey.x,1.)*step(0.,ey.y)*step(ey.y,1.); vec3 eyeC=diffuseColor.rgb; diffuseColor.rgb*=uTint; // the eyes sit in one corner of the skin picture and keep their own colour
      float grain=.82+.36*fract(sin(dot(floor(vMapUv*900.),vec2(12.9898,78.233)))*43758.5453);
      diffuseColor.rgb=mix(diffuseColor.rgb,uBeard.rgb*grain,clamp(vMask.x*uBeard.a,0.,1.));
      // hair drawn on the head itself: a fade gets thinner towards the ears, braids run from the forehead to the neck
      float cut=1.; if(uCut==1.) cut=.3+.7*smoothstep(1.60,1.70,vP.y); if(uCut==2.) cut=mix(.45,1.,smoothstep(.12,.34,abs(fract(vP.x*46.+.5)-.5)))*(.8+.2*sin(vP.z*330.+vP.y*330.));
      diffuseColor.rgb=mix(diffuseColor.rgb,uScalp.rgb*grain,clamp(vMask.y*uScalp.a*cut,0.,1.));
      if(eye>0.){ float d=min(length(ey-vec2(.707,.297)),length(ey-vec2(.293,.71))); diffuseColor.rgb=mix(eyeC,uIris*(.5+2.*eyeC.r),smoothstep(.125,.105,d)*smoothstep(.040,.052,d)); }
      float slv=smoothstep(.45,.55,vMask.w)*(1.-smoothstep(.3,.5,vMask.z))*uSleeve.a;
      diffuseColor.rgb=mix(diffuseColor.rgb,uSleeve.rgb,slv);
      diffuseColor.rgb=mix(diffuseColor.rgb,uGlove.rgb,smoothstep(.3,.5,vMask.z)*uGlove.a);`).replace("#include <opaque_fragment>", RIM(".34"));
};
const V4 = (hex, a) => { const c = new THREE.Color(hex); return { value: new THREE.Vector4(c.r, c.g, c.b, a) }; };

export class PlayerModel {
  constructor(kit, look, kitTexture) {
    this.kit = kit; this.root = new THREE.Group(); this.pose = new Pose(kit); this.tmp = new Pose(kit);
    const dummy = kit.bones.map(() => new THREE.Bone()); this.skel = new THREE.Skeleton(dummy, dummy.map(() => new THREE.Matrix4()));
    this.skel.computeBoneTexture(); // three.js would do this at the first drawing and change the size of the array, after the replay has already copied it
    this.skel.update = () => { if (this.skel.boneTexture) this.skel.boneTexture.needsUpdate = true; };
    const f = look.scale || 1; this.scale = f; this.root.scale.setScalar(f);
    const u = { uTint: { value: new THREE.Color(...(look.tint || [1, 1, 1])) }, uBeard: V4(look.hairColor, look.beard || 0), uScalp: look.hair === "bald" ? V4(look.scalpSkin || "#a9765a", 0.9) : V4(look.hairColor, { none: 0.92, fade: 1, braids: 1 }[look.hair] || 0.8), uCut: { value: { fade: 1, braids: 2 }[look.hair] || 0 }, uIris: { value: new THREE.Color(look.iris || "#4a2c17") }, uGlove: V4(look.gloves || "#ffffff", look.gloves ? 1 : 0), uSleeve: V4(look.sleeves || "#ffffff", look.sleeves ? 1 : 0) };
    const skin = new THREE.MeshStandardMaterial({ map: kit.skinTex[look.skin || 0], roughness: 0.62, envMapIntensity: 0.55 }); skin.onBeforeCompile = skinCompile(u); skin.customProgramCacheKey = () => "txi-skin";
    const cloth = new THREE.MeshStandardMaterial({ map: kitTexture, normalMap: kit.clothN, normalScale: new THREE.Vector2(1.5, -1.5), roughness: 0.82, side: THREE.DoubleSide, envMapIntensity: 0.6 });
    const uTrim = { value: new THREE.Color(look.trim || "#ffffff") }, uFl = (this.uFl = { value: new THREE.Vector2(0, 0) }); // x: how much the cloth moves, y: time
    this.uSh = { value: 0 }; // 1: he stands in the shadow of the roof
    cloth.onBeforeCompile = (s) => {
      s.uniforms.uTrim = uTrim; s.uniforms.uFl = uFl; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aMask; varying vec4 vMask; varying vec3 vP; uniform vec2 uFl;").replace("#include <beginnormal_vertex>", `#include <beginnormal_vertex>
        float loose=uFl.x*smoothstep(1.42,1.05,position.y)*smoothstep(.44,.56,position.y), w1=position.y*34.+position.x*19.+uFl.y*12., w2=position.y*19.-position.z*26.-uFl.y*8.; objectNormal+=vec3(cos(w2)*.35,cos(w1)*.5,-cos(w2)*.35)*loose;`).replace("#include <begin_vertex>", "#include <begin_vertex>\nvMask=aMask; vP=position; transformed+=normal*(sin(w1)+sin(w2))*.0065*loose;"); // shirt and shorts ripple when he runs
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec4 vMask; varying vec3 vP; uniform vec3 uTrim;").replace("#include <map_fragment>", `#include <map_fragment>
        float e=max(vMask.x,vMask.y*.68), w=fwidth(e)+1e-4; diffuseColor.rgb=mix(diffuseColor.rgb,uTrim*(gl_FrontFacing?1.:.45),smoothstep(.5-w,.5+w,e));
        if(!gl_FrontFacing) diffuseColor.rgb*=.55;`).replace("#include <opaque_fragment>", RIM(".28"));
    }; cloth.customProgramCacheKey = () => "txi-cloth";
    for (const m of [skin, cloth]) { const o = m.onBeforeCompile; m.onBeforeCompile = (s) => { o(s); s.uniforms.uSh = this.uSh; s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uSh;").replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\nreflectedLight.directDiffuse*=1.-uSh; reflectedLight.directSpecular*=1.-uSh;"); }; }
    const hc = new THREE.Color(look.hairColor).multiplyScalar(4.2);
    const hair = new THREE.MeshStandardMaterial({ map: kit.hairTex, color: hc, alphaTest: 0.38, alphaToCoverage: true, side: THREE.DoubleSide, roughness: 0.68, envMapIntensity: 0.5 });
    const hairPart = !kit.parts["hair_" + look.hair] ? "hair_none" : "hair_" + look.hair;
    this.meshes = [["skin", skin], ["kit", cloth], [hairPart, hair]].map(([p, mat]) => {
      const lods = kit.geometry(p, look.shape || {}), m = new THREE.SkinnedMesh(lods[0], mat);
      m.bindMode = THREE.DetachedBindMode; m.bind(this.skel, new THREE.Matrix4()); m.userData.lods = lods; m.castShadow = p !== hairPart || hairPart !== "hair_none"; m.receiveShadow = p === "kit";
      m.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.7); m.computeBoundingSphere = () => {}; this.root.add(m); return m;
    });
    this.lod = 0; this.phase = Math.random(); this.act = null; this.actW = 0; this.idleT = Math.random() * 5; this.lookYaw = 0; this.hipYaw = 0; this.lean = 0; this.bank = 0; this.v = 0; this.sway = 0; this.wSide = 0; this.wBack = 0; this.tmp2 = new Pose(kit); this.feet = [0, 1].map(() => ({ on: false, x: 0, z: 0, dx: 0, dz: 0 }));
  }
  setLod(k) { if (k === this.lod) return; this.lod = k; for (const m of this.meshes) m.geometry = m.userData.lods[k]; }
  // one-shot action: {clip, from, to, rate, fadeIn, fadeOut, mask, onDone}
  play(name, o = {}) { const c = this.kit.clips[name]; this.prev = this.act && this.actW > 0.05 ? this.act : null; this.act = { c, name, t: o.from || 0, to: o.to ?? (c.n - 1) / c.fps, rate: o.rate || 1, fi: o.fadeIn ?? 0.1, fo: o.fadeOut ?? 0.18, hold: o.hold || 0, mask: o.mask || null, age: 0, loop: !!o.loop, y: o.y, next: o.next }; }
  stop(fade = 0.2) { if (this.act) { this.act.loop = false; this.act.hold = 0; this.act.fo = fade; this.act.to = Math.min(this.act.to, this.act.t); } }
  /** which two strides to mix at this speed: walk, jog, run, fast run or sprint; every one is indexed by the same phase */
  gait(v) { const C = this.kit.clips, G = this.kit.gaits || (this.kit.gaits = ["walk", "jog", "run", "fast", "sprint"].map((k) => C[k])); let i = 0; while (i < G.length - 2 && v > G[i + 1].speed) i++; const a = G[i], b = G[i + 1]; return { a, b, k: smooth(0, 1, (v - a.speed) / (b.speed - a.speed)) }; }
  /** s: {speed, phase (0-1, from the distance covered), moveYaw (relative to facing), look (relative yaw), dt, ready, dive:{k,side,h}, tackle, accel, turn, x, z, yaw (where the body stands)} */
  update(s) {
    const K = this.kit, { idle, ready, back, side, sideL } = K.clips, P = this.pose, T = this.tmp, dt = s.dt, B = K.b, NP = 40;
    this.v += (s.speed - this.v) * Math.min(1, dt * 14); const v = this.v / this.scale, my = clamp(s.moveYaw || 0, -Math.PI, Math.PI), am = Math.abs(my), ease = Math.min(1, dt * 9);
    // ---- locomotion. Forward strides turn the hips up to 50 degrees; beyond that he shuffles sideways or backpedals
    this.wSide += (smooth(0.85, 1.25, am) * (1 - smooth(1.95, 2.35, am)) * smooth(0.5, 1.4, v) * (1 - smooth(3.6, 4.8, v)) - this.wSide) * ease; this.wBack += (smooth(1.95, 2.35, am) - this.wBack) * ease;
    const hip = am > 2.1 ? my - Math.sign(my) * Math.PI : clamp(my, -1.2, 1.2) * (1 - this.wSide); this.hipYaw += (hip * smooth(0.3, 1.5, v) - this.hipYaw) * ease;
    let ph = s.phase; if (ph === undefined) ph = this.phase = (this.phase + (v * dt) / (0.8 + 0.52 * v - 0.0156 * v * v)) % 1; const g = this.gait(v), f = ph * NP; K.sample(g.a, f / NP, P); if (g.k > 0) { K.sample(g.b, f / NP, T); P.blend(T, g.k); }
    if (this.wBack > 0.01) { const slow = 1 - smooth(1.2, 2.4, v); K.sample(K.clips.jog, 1 - f / NP, T); if (slow > 0) { const J = this.tmp2; K.sample(back, f / NP, J); T.blend(J, slow); } P.blend(T, this.wBack); }
    if (this.wSide > 0.01) { K.sample(my > 0 ? sideL : side, f / NP, T); P.blend(T, this.wSide * 0.9); }
    this.idleT += dt; const wi = 1 - smooth(0.15, 1.1, v);
    if (wi > 0) { K.sample(idle, this.idleT, T); P.blend(T, wi); }
    if (s.ready) { K.sample(ready, this.idleT, T); P.blend(T, 0.5 * s.ready * (1 - 0.75 * smooth(0.8, 3, v))); }
    P.turn(0, 0, 1, 0, this.hipYaw, true); P.turn(B.spine, 0, 1, 0, -this.hipYaw * 0.5); P.turn(B.chest, 0, 1, 0, -this.hipYaw * 0.5); // legs follow the direction of travel, chest keeps facing play
    // ---- one-shot action
    const A = this.act;
    if (A) {
      A.age += dt; A.t += dt * A.rate; if (A.loop && A.t > A.to) A.t -= A.to;
      let out = 1; if (!A.loop && A.t > A.to) { const over = A.t - A.to; out = 1 - smooth(A.hold, A.hold + A.fo, over); if (A.next && over > A.hold) { this.play(...A.next); this.act.age = this.act.fi; out = 1; } if (over > A.hold + A.fo && !A.next) this.act = null; }
      this.actW = Math.min(smooth(0, A.fi, A.age), out); K.sample(A.c, Math.min(A.t, A.to), T); if (A.y !== undefined) T.hip[1] = A.y;
      T.hip[0] = T.hip[2] = 0; P.blend(T, this.actW, A.mask);
    } else this.actW = 0;
    if (s.stumble) this.stagger(P, s.stumble);
    // ---- head and chest follow the ball
    const look = clamp((s.look || 0) - clamp((s.turn || 0) * 0.3, -0.5, 0.5) * smooth(1, 3, v), -1.25, 1.25) * (1 - this.actW * 0.8); // the head goes into a turn first
     this.lookYaw += (look - this.lookYaw) * Math.min(1, dt * 7);
    P.turn(B.chest, 0, 1, 0, this.lookYaw * 0.22); P.turn(B.neck, 0, 1, 0, this.lookYaw * 0.33); P.turn(B.head, 0, 1, 0, this.lookYaw * 0.45); P.turn(B.head, 1, 0, 0, (s.lookDown || 0) * (1 - this.actW));
    if (s.dive) this.dive(P, s.dive);
    if (s.arms) { const r = s.arms; P.turn(B.uarmL, 0, 0, 1, r, true); P.turn(B.uarmR, 0, 0, 1, -r, true); }
    P.solve();
    if (!s.dive && !s.floor && this.actW < 0.3) { const low = Math.min(P.p[B.toeL * 3 + 1], P.p[B.toeR * 3 + 1]) - K.heads[B.toeL * 3 + 1]; if (low < 0) { P.hip[1] -= low; for (let i = 1; i < P.p.length; i += 3) P.p[i] -= low; } } // no foot below the grass
    if (s.tackle) this.lunge(P, s.tackle, s.ball);
    if (s.armUp) { P.solve(); const S = V(P.p, B.uarmR * 3), H = V(P.p, B.handR * 3), up = [S[0] - 0.1, S[1] + 0.54, S[2] + 0.12]; legTo(P, B.uarmR, B.farmR, B.handR, H.map((v, i) => v + (up[i] - v) * s.armUp + (i === 2 ? 0.25 * Math.sin(Math.PI * s.armUp) : 0)), mul(about([1, 0, 0], -2.6 * s.armUp), Q4(P.w, B.handR * 4))); P.solve(); } // shows a card
    // ---- weight: the body leans into acceleration and turns while the feet stay where they are; a planted foot does not slide
    const busy = s.dive || s.kick || this.actW > 0.3 || s.floor || s.tackle || s.stumble, lean = clamp((s.accel || 0) * 0.026, -0.17, 0.2), bank = clamp(Math.atan(((s.turn || 0) * this.v) / 9.81) * 0.55 + (this.sway || 0), -0.4, 0.4); this.lean += ((busy ? 0 : lean) - this.lean) * Math.min(1, dt * 7); this.bank += ((busy ? 0 : bank) - this.bank) * Math.min(1, dt * 8); if (this.sway) this.sway *= Math.exp(-dt * 6);
    if (s.x !== undefined) this.plant(P, s, g, busy, wi);
    if (s.kick) this.kick(P, s.kick); else if (s.reach?.w > 0.01) this.reach(P, s.reach, !!s.dive);
    P.write(this.skel.boneMatrices); this.uFl.value.set(0.12 + 0.88 * smooth(1, 6.5, v), this.idleT);
  }
  plant(P, s, g, busy, wi) {
    const B = this.kit.b, c = Math.cos(s.yaw), n = Math.sin(s.yaw), sc = this.scale, dt = s.dt, ix = Math.floor(s.phase * 40) % 40, F = this.feet, tg = [], fq = [], fwd = this.wBack < 0.4 && this.wSide < 0.4 ? (g.k > 0.5 ? g.b : g.a).con : this.wSide >= 0.4 ? this.kit.clips[(s.moveYaw || 0) > 0 ? "sideL" : "side"].con : this.kit.clips.back.con;
    for (let k = 0; k < 2; k++) {
      const j = (k ? B.footR : B.footL) * 3, ax = P.p[j], az = P.p[j + 2], wx = s.x + (c * ax + n * az) * sc, wz = s.z + (-n * ax + c * az) * sc, f = F[k], down = !busy && (wi > 0.6 || fwd[k][ix] === "1");
      if (down) { if (!f.on) { f.on = true; f.x = wx + f.dx; f.z = wz + f.dz; } const dx = f.x - wx, dz = f.z - wz, e = Math.sqrt(dx * dx + dz * dz), m = 0.17; if (e > 0.6) { f.on = false; f.dx = f.dz = 0; } else if (e > m) { f.x = wx + (dx / e) * m; f.z = wz + (dz / e) * m; } if (f.on) { f.dx = f.x - wx; f.dz = f.z - wz; } }
      else { f.on = false; const r = Math.exp(-dt * 11); f.dx *= r; f.dz *= r; }
      tg.push([ax + (c * f.dx - n * f.dz) / sc, P.p[j + 1], az + (n * f.dx + c * f.dz) / sc]); fq.push(Q4(P.w, (k ? B.footR : B.footL) * 4));
    }
    if (busy && Math.abs(this.lean) + Math.abs(this.bank) < 0.01) return;
    P.turn(0, 1, 0, 0, this.lean, true); P.turn(0, 0, 0, 1, this.bank, true); P.hip[0] -= Math.sin(this.bank) * P.hip[1]; P.hip[2] += Math.sin(this.lean) * P.hip[1] * 0.6; P.hip[1] *= Math.cos(this.bank) * 0.995; P.solve();
    if (busy) return; legTo(P, B.thighL, B.shinL, B.footL, tg[0], fq[0]); legTo(P, B.thighR, B.shinR, B.footR, tg[1], fq[1]); P.solve();
  }
  /** standing tackle: he drops his hips, plants one leg and reaches with the other until the boot is on the ball. t: seconds since it started, ball: where the ball is in his own frame */
  lunge(P, t, ball) {
    const B = this.kit.b, e = smooth(0, 0.18, t) * (1 - smooth(0.3, 0.54, t)); if (e <= 0) return; const A = [V(P.p, B.footL * 3), V(P.p, B.footR * 3)], F = [Q4(P.w, B.footL * 4), Q4(P.w, B.footR * 4)], b = ball || [A[1][0], 0.11, 0.75];
    if (this.tkFoot === undefined || t < 0.05) this.tkFoot = Math.hypot(b[0] - A[0][0], b[2] - A[0][2]) < Math.hypot(b[0] - A[1][0], b[2] - A[1][2]) ? 0 : 1; const k = this.tkFoot, sd = k ? 1 : -1, H = V(P.p, (k ? B.thighR : B.thighL) * 3), rest = this.kit.heads[B.footL * 3 + 1];
    P.hip[1] -= 0.17 * e; P.hip[2] += 0.1 * e; P.turn(0, 1, 0, 0, 0.1 * e, true); P.turn(0, 0, 1, 0, -sd * -0.22 * e, true); P.turn(B.spine, 1, 0, 0, 0.3 * e); P.turn(B.uarmL, 0, 0, 1, (k ? 1.0 : 0.55) * e, true); P.turn(B.uarmR, 0, 0, 1, -(k ? 0.55 : 1.0) * e, true); P.turn(B[k ? "uarmL" : "uarmR"], 1, 0, 0, -0.7 * e, true); P.solve();
    let dx = b[0] - H[0], dz = b[2] - 0.12 - H[2]; const d = Math.hypot(dx, dz), m = Math.min(1, 0.82 / (d || 1)); const to = [H[0] + dx * m, Math.max(rest * 0.9, 0.09) + 0.05 * Math.sin(Math.PI * smooth(0, 0.2, t)), H[2] + dz * m], from = A[k], tg = from.map((x, i) => x + (to[i] - x) * e), sup = A[1 - k], back = [sup[0], sup[1] + (rest - sup[1]) * e, sup[2] - 0.16 * e];
    legTo(P, k ? B.thighL : B.thighR, k ? B.shinL : B.shinR, k ? B.footL : B.footR, back, F[1 - k]); legTo(P, k ? B.thighR : B.thighL, k ? B.shinR : B.shinL, k ? B.footR : B.footL, tg, mul(about([0, 1, 0], -sd * 0.75 * e), F[k])); P.solve(); // the inside of the boot meets the ball
  }
  /** striking the ball: swing back, standing foot beside the ball, the boot goes through it, follow-through along the ball's path.
   *  t: seconds from the contact (negative before), at: the ball in his own frame, dir: where it goes, vel: his own speed, style: a line of STRIKE, wind: length of the swing back */
  kick(P, s) {
    const B = this.kit.b, H = this.kit.heads, S = STRIKE[s.style], { t, power: pw, wind: T0 } = s, k = s.foot, sd = k ? -1 : 1, J = [[B.thighL, B.shinL, B.footL, B.toeL], [B.thighR, B.shinR, B.footR, B.toeR]], j = J[k], o = J[1 - k], Y = [0, 1, 0];
    const dl = Math.hypot(...s.dir) || 1, d = [s.dir[0] / dl, 0, s.dir[1] / dl], left = [d[2], 0, -d[0]], along = (a, f, u = 0, l = 0) => [a[0] + d[0] * f + left[0] * l, a[1] + u, a[2] + d[2] * f + left[2] * l];
    const on = smooth(-T0, -T0 * 0.5, t) * (1 - smooth(0.2, 0.44, t)), back = smooth(-T0, -T0 * 0.4, t) * (1 - smooth(-T0 * 0.4, 0.02, t)), thru = smooth(-0.03, 0.13, t) * (1 - smooth(0.2, 0.44, t)); if (on <= 0) return;
    const tw = sd * (0.42 * back - 0.4 * thru) * pw; P.turn(0, 0, 1, 0, tw, true); P.turn(0, 0, 0, 1, sd * S.tilt * on, true); P.turn(B.spine, 0, 1, 0, -tw * 1.5); P.turn(B.spine, 1, 0, 0, -0.16 * pw * back + S.lean * on + 0.14 * pw * thru); P.hip[0] -= sd * S.tilt * 0.35 * on; P.hip[1] -= (0.03 + 0.03 * pw) * on;
    const far = k ? B.uarmL : B.uarmR, own = k ? B.uarmR : B.uarmL; P.turn(far, 0, 0, 1, -sd * (0.35 + 0.75 * pw) * on, true); P.turn(far, 1, 0, 0, (0.5 * back - 0.7 * thru) * pw, true); P.turn(own, 0, 0, 1, sd * 0.35 * pw * on, true); P.turn(own, 1, 0, 0, (-0.35 * back + 0.75 * thru) * pw, true); P.turn(B.head, 1, 0, 0, 0.22 * on * (1 - thru)); P.solve();
    // the standing foot: next to the ball, and it stays there while he moves over it
    const head = Math.atan2(d[0], d[2]), turnIn = clamp(head, -0.7, 0.7), rest = H[o[2] * 3 + 1], hold = clamp(t, -0.12, 0.16), stand = along([s.at[0] - s.vel[0] * hold, 0, s.at[2] - s.vel[1] * hold], S.heel ? 0.1 : -0.07, 0, -sd * 0.25), wp = smooth(-T0 * 0.75, -T0 * 0.35, t) * (1 - smooth(0.1, 0.3, t)); stand[1] = rest;
    const A0 = V(P.p, o[2] * 3), Fo = near4(Q4(P.w, o[2] * 4), about(Y, turnIn), wp), At = mix3(A0, stand, wp); const away = Math.hypot(stand[0] - P.hip[0], stand[2] - P.hip[2]) - 0.2; if (away > 0) { const q = (Math.min(away, 0.45) / (away + 0.2)) * wp; P.hip[0] += (stand[0] - P.hip[0]) * q; P.hip[2] += (stand[2] - P.hip[2]) * q; P.solve(); } // steps to the ball instead of leaning over to it
    const Hp = V(P.p, o[0] * 3), L = len(sub(V(H, o[1] * 3), V(H, o[0] * 3))) + len(sub(V(H, o[2] * 3), V(H, o[1] * 3)));
    const flat = Math.hypot(At[0] - Hp[0], At[2] - Hp[2]), drop = clamp(Hp[1] - At[1] - Math.sqrt(Math.max(0.01, (L * 0.985) ** 2 - flat * flat)), 0, 0.12); if (drop > 0) { P.hip[1] -= drop; P.solve(); }
    // the kicking foot: which part of the boot meets the ball, and the path before and after
    const F = sub(V(H, j[3] * 3), V(H, j[2] * 3)), spot = S.heel ? [0, -0.02, -0.06] : F.map((v) => v * S.at), Qc = S.heel ? about(Y, 0) : mul(about(Y, head + sd * S.out), about([1, 0, 0], S.toe)), r = rotv(Qc, spot), C = along([s.at[0] - r[0], Math.max(0.055, s.at[1] - 0.04) - r[1], s.at[2] - r[2]], -0.155); C[1] = Math.max(C[1], rest * 0.8);
    const N = V(P.p, j[2] * 3), Fk = Q4(P.w, j[2] * 4), bk = along(C, -S.bs * (0.55 + 0.45 * pw), S.bh * (0.5 + 0.5 * pw), sd * 0.07), end = along(C, S.ft * (0.5 + 0.5 * pw), S.fh * (0.35 + 0.65 * pw) + (s.lift || 0), -sd * S.cross), T1 = T0 * 0.45; let X;
    if (t < -T1) X = mix3(N, bk, smooth(-T0, -T1, t)); else if (t < 0) X = bez(bk, along(C, -0.22, 0.015), C, ((t + T1) / T1) ** 1.35); else if (t < 0.17) X = bez(C, along(C, S.ft * 0.6, 0.02), end, 1 - (1 - t / 0.17) ** 1.8); else X = mix3(end, N, smooth(0.17, 0.44, t));
    const wq = smooth(-T0 * 0.85, -T0 * 0.3, t) * (1 - smooth(0.12, 0.4, t)); legTo(P, o[0], o[1], o[2], At, Fo); legTo(P, j[0], j[1], j[2], X, near4(Fk, Qc, wq)); P.solve();
  }
  /** puts a boot on the ball. at: the ball in his own frame, from: the side of the ball the boot is on, w: 0 free leg, 1 on the ball, foot: 0 left, 1 right, or the nearer one */
  reach(P, R, flying) {
    const B = this.kit.b, w = R.w; if (R.part && R.part !== "foot") { // the head or the hands: his whole body goes a little way towards the ball, the arms do the rest
      const stay = !flying && R.part === "hands" ? [[B.thighL, B.shinL, B.footL], [B.thighR, B.shinR, B.footR]].map((j) => [j, V(P.p, j[2] * 3), Q4(P.w, j[2] * 4)]) : null, low = stay ? smooth(1.0, 0.25, R.at[1]) * w : 0; if (low > 0) { P.hip[1] -= 0.4 * low; P.hip[2] -= 0.12 * low; P.turn(B.spine, 1, 0, 0, 0.55 * low); P.turn(B.chest, 1, 0, 0, 0.3 * low); P.turn(B.head, 1, 0, 0, -0.35 * low); P.solve(); } // a low ball: he goes down with his knees
      const hd = V(P.p, B.head * 3), S = R.part === "head" ? [hd[0], hd[1] + 0.1, hd[2] + 0.09] : V(P.p, B.chest * 3), g = sub(R.at, S), l = len(g), far = R.part === "head" ? 0.07 : 0.62, m = l > far ? Math.min(0.5, l - far) / l : 0; P.hip[0] += g[0] * m * w; P.hip[1] += clamp(g[1] * m, -0.25, 0.45) * w; P.hip[2] += g[2] * m * w; P.solve(); if (R.part === "head") return; if (stay) { const sx = g[0] * m * w * 0.7; for (const [j, f, q] of stay) legTo(P, j[0], j[1], j[2], [f[0] + sx, f[1], f[2]], q); P.solve(); }
      for (const [k, u, f, h] of [[1, B.uarmL, B.farmL, B.handL], [-1, B.uarmR, B.farmR, B.handR]]) { const A = V(P.p, h * 3), c = [R.at[0] + k * 0.09, R.at[1], R.at[2] - 0.05]; legTo(P, u, f, h, A.map((v, i) => v + (c[i] - v) * w), Q4(P.w, h * 4)); } P.solve(); return; }
    const J = [[B.thighL, B.shinL, B.footL, B.toeL], [B.thighR, B.shinR, B.footR, B.toeR]], to = [R.at[0] + R.from[0] * 0.15, Math.max(0.05, R.at[1] - 0.045), R.at[2] + R.from[1] * 0.15], mid = (j) => { const a = V(P.p, j[2] * 3), t = V(P.p, j[3] * 3); return a.map((v, i) => v + (t[i] - v) * 0.8); }, gap = (j) => len(sub(mid(j), to));
    const k = R.foot ?? (this.foot ??= gap(J[0]) < gap(J[1]) ? 0 : 1); R.foot = k; const j = J[k], o = J[1 - k], rest = V(P.p, o[2] * 3), fo = Q4(P.w, o[2] * 4), fk = Q4(P.w, j[2] * 4), C = mid(j), A = V(P.p, j[2] * 3), T = A.map((v, i) => v + (to[i] - C[i]) * w), H = V(P.p, j[0] * 3), L = this.kit.leg ?? (this.kit.leg = len(sub(V(this.kit.heads, j[1] * 3), V(this.kit.heads, j[0] * 3))) + len(sub(V(this.kit.heads, j[2] * 3), V(this.kit.heads, j[1] * 3))));
    const flat = Math.hypot(T[0] - H[0], T[2] - H[2]), drop = clamp(H[1] - T[1] - Math.sqrt(Math.max(0.01, (L * 0.985) ** 2 - flat * flat)), 0, 0.07); if (drop > 0) { P.hip[1] -= drop; P.solve(); } // bends the standing leg when the ball is far away
    if (drop > 0) legTo(P, o[0], o[1], o[2], rest, fo); legTo(P, j[0], j[1], j[2], T, fk); P.solve();
  }
  /** knocked off balance: falls forward for a moment, throws the arms out and finds his feet again */
  stagger(P, t) { const B = this.kit.b, e = smooth(0, 0.14, t) * (1 - smooth(0.4, 0.95, t)); if (e <= 0) return; const w = Math.sin(t * 13); P.hip[1] -= 0.09 * e; P.turn(0, 1, 0, 0, 0.2 * e, true); P.turn(0, 0, 0, 1, 0.12 * w * e, true); P.turn(B.spine, 1, 0, 0, 0.38 * e); P.turn(B.chest, 0, 1, 0, 0.2 * w * e); P.turn(B.uarmL, 0, 0, 1, (0.95 + 0.4 * w) * e, true); P.turn(B.uarmR, 0, 0, 1, -(0.95 - 0.4 * w) * e, true); P.turn(B.head, 1, 0, 0, -0.35 * e); }
  dive(P, d) { // out: 0-1 back on the feet; k: 0 set -> 1 full stretch -> 2 on the ground; side: +1 = player's left; h: target height
    const B = this.kit.b, o = 1 - smooth(0, 1, d.out || 0), e = smooth(0, 0.96, d.k) * o, g = smooth(1, 1.6, d.k) * o, push = smooth(0, 0.3, d.k) * (1 - smooth(0.4, 0.9, d.k)) * o, s = d.side, up = d.h * (1 - g), near = s > 0 ? "L" : "R", far = s > 0 ? "R" : "L";
    P.turn(0, 0, 0, 1, -s * e * (1.38 - 0.55 * up + 0.12 * g), true); P.hip[1] = P.hip[1] * (1 - e) + (0.5 + d.h * 0.62) * e; P.hip[1] = P.hip[1] * (1 - g) + 0.16 * g - 0.16 * push; P.turn(B.spine, 0, 0, 1, -s * 0.18 * e * (1 - g));
    const rest = 1 - 0.4 * smooth(1.5, 2, d.k); P.turn(B["uarm" + near], 0, 0, 1, s * 2.95 * e * rest, true); P.turn(B["uarm" + far], 0, 0, 1, -s * 3.2 * e * rest, true); if (d.k <= 0) { P.hip[1] -= 0.12; P.turn(B.spine, 1, 0, 0, 0.2); } P.turn(B["uarm" + far], 1, 0, 0, -0.35 * e, true); // both hands go to the ball
    const leg = (b, x, a) => P.turn(B[b], 1, 0, 0, x * a, true); leg("thigh" + near, -0.55, push); leg("shin" + near, 1.0, push); leg("thigh" + far, -0.7, e * (1 - 0.5 * g)); leg("shin" + far, 1.1, e * (1 - 0.4 * g)); leg("thigh" + near, 0.15, e); leg("shin" + near, 0.35, e);
  }
  dispose() { for (const m of this.meshes) { m.userData.lods.forEach((g) => g.dispose()); m.material.dispose(); } this.meshes[1].material.map?.dispose(); this.skel.dispose(); }
}
