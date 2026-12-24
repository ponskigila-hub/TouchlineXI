// Player bodies: shared mesh data, one unique face/build per player, and the pose blender.
import * as THREE from "three";

const TA = { pos: Int16Array, delta: Int16Array, uv: Uint16Array, si: Uint8Array, sw: Uint8Array, mask: Uint8Array, pid: Uint16Array, q: Int16Array, hip: Int16Array };
const TAU = Math.PI * 2;
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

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
    for (const k of ["walk", "jog", "sprint"]) this.analyseGait(this.clips[k]);
    // mirrored copies so left-footed players really kick with the left foot
    for (const k of Object.keys(this.clips)) if (k.startsWith("kick")) this.clips[k + "L"] = this.mirror(this.clips[k]);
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
  // find the stride speed of a loop (how fast the planted foot travels backwards) and where the left foot is furthest forward
  analyseGait(c) {
    const pose = new Pose(this), L = this.b.toeL, R = this.b.toeR, z = [], y = [];
    for (let f = 0; f < c.n; f++) { this.sample(c, f / c.fps, pose); pose.solve(); z.push([pose.p[L * 3 + 2], pose.p[R * 3 + 2]]); y.push([pose.p[L * 3 + 1], pose.p[R * 3 + 1]]); }
    let sum = 0, k = 0;
    for (const s of [0, 1]) { const lo = Math.min(...y.map((v) => v[s])); for (let f = 0; f < c.n; f++) { const g = (f + 1) % c.n; if (y[f][s] < lo + 0.025 && y[g][s] < lo + 0.025) { sum += (z[f][s] - z[g][s]) * c.fps; k++; } } }
    c.speed = Math.max(0.8, sum / Math.max(k, 1)); c.lead = z.reduce((a, v, f) => (v[0] - v[1] > z[a][0] - z[a][1] ? f : a), 0) / c.n; c.dur = c.n / c.fps;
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
    const p = this.parts[name], n = p.n, S = this.shapes.length, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), acc = new Float32Array((Math.max(...p.pid) + 1) * 3);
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

// ---- materials
const skinCompile = (u) => (s) => {
  Object.assign(s.uniforms, u);
  s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aMask; varying vec4 vMask;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvMask=aMask;\ntransformed+=normal*uGlove.a*aMask.z*.006+normal*uSleeve.a*aMask.w*.008;").replace("void main() {", "uniform vec4 uGlove; uniform vec4 uSleeve;\nvoid main() {");
  s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec4 vMask; uniform vec3 uTint; uniform vec4 uBeard; uniform vec4 uScalp; uniform vec4 uGlove; uniform vec4 uSleeve;")
    .replace("#include <map_fragment>", `#include <map_fragment>
      diffuseColor.rgb*=uTint;
      float grain=.82+.36*fract(sin(dot(floor(vMapUv*900.),vec2(12.9898,78.233)))*43758.5453);
      diffuseColor.rgb=mix(diffuseColor.rgb,uBeard.rgb*grain,clamp(vMask.x*uBeard.a,0.,1.));
      diffuseColor.rgb=mix(diffuseColor.rgb,uScalp.rgb*grain,clamp(vMask.y*uScalp.a,0.,1.));
      float slv=smoothstep(.45,.55,vMask.w)*(1.-smoothstep(.3,.5,vMask.z))*uSleeve.a;
      diffuseColor.rgb=mix(diffuseColor.rgb,uSleeve.rgb,slv);
      diffuseColor.rgb=mix(diffuseColor.rgb,uGlove.rgb,smoothstep(.3,.5,vMask.z)*uGlove.a);`);
};
const V4 = (hex, a) => { const c = new THREE.Color(hex); return { value: new THREE.Vector4(c.r, c.g, c.b, a) }; };

export class PlayerModel {
  constructor(kit, look, kitTexture) {
    this.kit = kit; this.root = new THREE.Group(); this.pose = new Pose(kit); this.tmp = new Pose(kit);
    const dummy = kit.bones.map(() => new THREE.Bone()); this.skel = new THREE.Skeleton(dummy, dummy.map(() => new THREE.Matrix4()));
    this.skel.update = () => { if (this.skel.boneTexture) this.skel.boneTexture.needsUpdate = true; };
    const f = look.scale || 1; this.scale = f; this.root.scale.setScalar(f);
    const u = { uTint: { value: new THREE.Color(...(look.tint || [1, 1, 1])) }, uBeard: V4(look.hairColor, look.beard || 0), uScalp: look.hair === "bald" ? V4(look.scalpSkin || "#a9765a", 0.9) : V4(look.hairColor, look.hair === "none" ? 0.92 : 0.8), uGlove: V4(look.gloves || "#ffffff", look.gloves ? 1 : 0), uSleeve: V4(look.sleeves || "#ffffff", look.sleeves ? 1 : 0) };
    const skin = new THREE.MeshStandardMaterial({ map: kit.skinTex[look.skin || 0], roughness: 0.62, envMapIntensity: 0.55 }); skin.onBeforeCompile = skinCompile(u); skin.customProgramCacheKey = () => "txi-skin";
    const cloth = new THREE.MeshStandardMaterial({ map: kitTexture, normalMap: kit.clothN, normalScale: new THREE.Vector2(1.5, -1.5), roughness: 0.82, side: THREE.DoubleSide, envMapIntensity: 0.6 });
    const uTrim = { value: new THREE.Color(look.trim || "#ffffff") };
    cloth.onBeforeCompile = (s) => {
      s.uniforms.uTrim = uTrim; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aMask; varying vec4 vMask;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvMask=aMask;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec4 vMask; uniform vec3 uTrim;").replace("#include <map_fragment>", `#include <map_fragment>
        float e=max(vMask.x,vMask.y), w=fwidth(e)+1e-4; diffuseColor.rgb=mix(diffuseColor.rgb,uTrim*(gl_FrontFacing?1.:.45),smoothstep(.5-w,.5+w,e));
        if(!gl_FrontFacing) diffuseColor.rgb*=.55;`);
    }; cloth.customProgramCacheKey = () => "txi-cloth";
    const hc = new THREE.Color(look.hairColor).multiplyScalar(4.2);
    const hair = new THREE.MeshStandardMaterial({ map: kit.hairTex, color: hc, alphaTest: 0.38, side: THREE.DoubleSide, roughness: 0.68, envMapIntensity: 0.5 });
    const hairPart = look.hair === "bald" || !kit.parts["hair_" + look.hair] ? "hair_none" : "hair_" + look.hair;
    this.meshes = [["skin", skin], ["kit", cloth], [hairPart, hair]].map(([p, mat]) => {
      const lods = kit.geometry(p, look.shape || {}), m = new THREE.SkinnedMesh(lods[0], mat);
      m.bindMode = THREE.DetachedBindMode; m.bind(this.skel, new THREE.Matrix4()); m.userData.lods = lods; m.castShadow = p !== hairPart || hairPart !== "hair_none"; m.receiveShadow = p === "kit";
      m.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.7); m.computeBoundingSphere = () => {}; this.root.add(m); return m;
    });
    this.lod = 0; this.phase = Math.random(); this.act = null; this.actW = 0; this.idleT = Math.random() * 5; this.lookYaw = 0; this.hipYaw = 0; this.lean = 0; this.bank = 0; this.v = 0;
  }
  setLod(k) { if (k === this.lod) return; this.lod = k; for (const m of this.meshes) m.geometry = m.userData.lods[k]; }
  // one-shot action: {clip, from, to, rate, fadeIn, fadeOut, mask, onDone}
  play(name, o = {}) { const c = this.kit.clips[name]; this.prev = this.act && this.actW > 0.05 ? this.act : null; this.act = { c, name, t: o.from || 0, to: o.to ?? (c.n - 1) / c.fps, rate: o.rate || 1, fi: o.fadeIn ?? 0.1, fo: o.fadeOut ?? 0.18, hold: o.hold || 0, mask: o.mask || null, age: 0, loop: !!o.loop, y: o.y }; }
  stop(fade = 0.2) { if (this.act) { this.act.loop = false; this.act.hold = 0; this.act.fo = fade; this.act.to = Math.min(this.act.to, this.act.t); } }
  /** s: {speed, moveYaw (relative to facing), look (relative yaw), dt, ready, dive:{k,side,h}, accel} */
  update(s) {
    const K = this.kit, { walk, jog, sprint, idle, ready } = K.clips, P = this.pose, T = this.tmp, dt = s.dt, B = K.b;
    this.v += (s.speed - this.v) * Math.min(1, dt * 12); const v = this.v / this.scale;
    // ---- locomotion: phase-matched walk / jog / sprint, played at the rate that keeps the planted foot still
    let my = s.moveYaw || 0, back = Math.abs(my) > 1.9; if (back) my -= Math.sign(my) * Math.PI; my = clamp(my, -1.15, 1.15);
    this.hipYaw += (my * smooth(0.3, 1.5, v) - this.hipYaw) * Math.min(1, dt * 9);
    let a = jog, b = sprint, k = smooth(jog.speed, sprint.speed * 1.02, v);
    if (v < jog.speed) { a = walk; b = jog; k = smooth(walk.speed * 1.1, jog.speed * 0.92, v); }
    const cyc = (a.speed * a.dur) * (1 - k) + (b.speed * b.dur) * k; // metres per cycle
    this.phase = (this.phase + ((back ? -1 : 1) * v * dt) / Math.max(cyc, 0.6) + 1) % 1;
    K.sample(a, (this.phase + a.lead) * a.dur, P); K.sample(b, (this.phase + b.lead) * b.dur, T); P.blend(T, k);
    this.idleT += dt; const wi = 1 - smooth(0.12, 1.0, v);
    if (wi > 0) { K.sample(idle, this.idleT, T); P.blend(T, wi); }
    if (s.ready) { K.sample(ready, this.idleT, T); P.blend(T, 0.55 * s.ready * (1 - 0.6 * smooth(1, 4, v))); }
    // legs follow the direction of travel, chest keeps facing play
    P.turn(0, 0, 1, 0, this.hipYaw, true); P.turn(B.spine, 0, 1, 0, -this.hipYaw * 0.5); P.turn(B.chest, 0, 1, 0, -this.hipYaw * 0.5);
    // ---- one-shot action
    const A = this.act;
    if (A) {
      A.age += dt; A.t += dt * A.rate; if (A.loop && A.t > A.to) A.t -= A.to;
      let out = 1; if (!A.loop && A.t > A.to) { const over = A.t - A.to; out = 1 - smooth(A.hold, A.hold + A.fo, over); if (over > A.hold + A.fo) this.act = null; }
      this.actW = Math.min(smooth(0, A.fi, A.age), out); K.sample(A.c, Math.min(A.t, A.to), T); if (A.y !== undefined) T.hip[1] = A.y;
      T.hip[0] = T.hip[2] = 0; P.blend(T, this.actW, A.mask);
    } else this.actW = 0;
    // ---- head and chest follow the ball
    const look = clamp(s.look || 0, -1.25, 1.25) * (1 - this.actW * 0.8); this.lookYaw += (look - this.lookYaw) * Math.min(1, dt * 7);
    P.turn(B.chest, 0, 1, 0, this.lookYaw * 0.22); P.turn(B.neck, 0, 1, 0, this.lookYaw * 0.33); P.turn(B.head, 0, 1, 0, this.lookYaw * 0.45); P.turn(B.head, 1, 0, 0, (s.lookDown || 0) * (1 - this.actW));
    if (s.dive) this.dive(P, s.dive);
    if (s.arms) { const r = s.arms; P.turn(B.uarmL, 0, 0, 1, r, true); P.turn(B.uarmR, 0, 0, 1, -r, true); }
    P.solve(); P.write(this.skel.boneMatrices);
    // ---- lean into acceleration and turns
    this.lean += (clamp((s.accel || 0) * 0.022, -0.16, 0.2) - this.lean) * Math.min(1, dt * 6); this.bank += (clamp((s.turn || 0) * 0.02, -0.24, 0.24) - this.bank) * Math.min(1, dt * 6);
  }
  dive(P, d) { // out: 0-1 back on the feet; k: 0 set -> 1 full stretch -> 2 on the ground; side: +1 = player's left; h: target height
    const B = this.kit.b, o = 1 - smooth(0, 1, d.out || 0), e = smooth(0, 0.75, d.k) * o, g = smooth(1, 1.6, d.k) * o, s = d.side, tilt = s * e * (1.15 + 0.35 * g) * (1 - 0.35 * d.h);
    P.turn(0, 0, 0, 1, -tilt, true); P.hip[1] = P.hip[1] * (1 - e) + (0.55 + d.h * 0.5) * e; P.hip[1] = P.hip[1] * (1 - g) + 0.17 * g;
    const up = 2.3 * e; P.turn(B.uarmL, 0, 0, 1, up + s * 0.18, true); P.turn(B.uarmR, 0, 0, 1, -up + s * 0.18, true);
    P.turn(B[s > 0 ? "thighR" : "thighL"], 1, 0, 0, -0.75 * e, true); P.turn(B[s > 0 ? "shinR" : "shinL"], 1, 0, 0, 1.0 * e, true); P.turn(B[s > 0 ? "thighL" : "thighR"], 0, 0, 1, 0.2 * s * e, true);
  }
  dispose() { for (const m of this.meshes) { m.userData.lods.forEach((g) => g.dispose()); m.material.dispose(); } this.meshes[1].material.map?.dispose(); this.skel.dispose(); }
}
