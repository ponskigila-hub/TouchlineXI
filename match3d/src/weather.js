// Sky, weather, light and the last touches on the picture: moving clouds, rain, wet grass, glowing lamps, soft extra shadows, a little blur.
// Everything is computed in the shaders from a few numbers, so it costs very little on a laptop without a graphics card.
import * as THREE from "three";
import { L, W } from "./engine.js";
const C = (h) => new THREE.Color(h), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k;
/** clouds and rain, both 0 to 1 */
export const WEATHER = { clear: [0.34, 0], cloudy: [0.86, 0], light: [0.93, 0.32], heavy: [1, 1] };
const KEYS = [ // afternoon, sunset, night
  { a: C("#2a69b4"), b: C("#8dbbe6"), c: C("#bcd4e8"), sun: C("#fff2dc"), si: 3.2, pos: [38, 62, 34], h1: C("#cfe4ff"), h2: C("#5d7a4a"), hi: 1.2, fog: C("#c4d8e6"), exp: 0.98, lamps: 0, env: 0.75 },
  { a: C("#34457f"), b: C("#a293a6"), c: C("#f3c49c"), sun: C("#ffd3a6"), si: 3.3, pos: [56, 44, 30], h1: C("#c9c6ea"), h2: C("#5f7a4e"), hi: 1.25, fog: C("#d2b0a6"), exp: 1.1, lamps: 0.7, env: 0.62 },
  { a: C("#040814"), b: C("#0d1a33"), c: C("#263752"), sun: C("#eef4ff"), si: 3.0, pos: [26, 58, 40], h1: C("#a9c1ea"), h2: C("#31482c"), hi: 1.05, fog: C("#0b1526"), exp: 1.02, lamps: 1, env: 0.5 }];
const GREY = C("#8b97a5"), DARK = C("#141b28");
export const START = { day: 0, sunset: 1, night: 2 };

/** soft, seamless noise used for clouds, cloud shadows and puddles */
function noiseTexture(n = 256) {
  const v = new Float32Array(n * n); let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let o = 0, cell = 64, amp = 1; o < 5; o++, cell /= 2, amp *= 0.55) { const g = n / cell, G = Array.from({ length: g * g }, rnd), at = (x, y) => G[((y + g) % g) * g + ((x + g) % g)]; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const X = x / cell, Y = y / cell, i = X | 0, j = Y | 0, s = (t) => t * t * (3 - 2 * t), u = s(X - i), w = s(Y - j); v[y * n + x] += amp * mix(mix(at(i, j), at(i + 1, j), u), mix(at(i, j + 1), at(i + 1, j + 1), u), w); } }
  let lo = 9, hi = -9; for (const x of v) { lo = Math.min(lo, x); hi = Math.max(hi, x); } const d = new Uint8Array(n * n * 4); v.forEach((x, i) => { d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = (255 * (x - lo)) / (hi - lo); d[i * 4 + 3] = 255; });
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
const glowTexture = () => { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "#fff"); r.addColorStop(0.08, "rgba(255,255,255,.75)"); r.addColorStop(0.25, "rgba(255,255,255,.22)"); r.addColorStop(0.55, "rgba(255,255,255,.06)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); };

export class Atmosphere {
  constructor(scene, renderer, time, weather) {
    this.scene = scene; this.r = renderer; this.tod = START[time] ?? 2; this.night = this.tod === 2; [this.cloud, this.rain] = WEATHER[weather] || WEATHER.clear; this.goal = [this.cloud, this.rain]; this.wet = this.rain; this.flash = 0; this.t = 0;
    this.noise = noiseTexture(); const u = (this.u = { uT: { value: 0 }, uNoise: { value: this.noise }, uCloud: { value: 0 }, uRain: { value: 0 }, uWet: { value: 0 }, uLamp: { value: 0 }, uOver: { value: 0 }, uA: { value: C("#000") }, uB: { value: C("#000") }, uC: { value: C("#000") }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunC: { value: C("#fff") }, uFocus: { value: new THREE.Vector3() }, uFlash: { value: 0 }, uRoof: { value: 0 } });
    this.hemi = new THREE.HemisphereLight("#fff", "#fff", 1); this.sun = new THREE.DirectionalLight("#fff", 1); this.sunPos = new THREE.Vector3(0, 60, 30); scene.add(this.hemi, this.sun, this.sun.target); scene.fog = new THREE.Fog("#000", 110, 330);
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(320, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u, vertexShader: "varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `varying vec3 p; uniform vec3 uA,uB,uC,uSun,uSunC; uniform float uT,uCloud,uLamp,uOver,uFlash; uniform sampler2D uNoise;
      void main(){ vec3 d=normalize(p); float h=clamp(d.y,0.,1.); vec3 k=mix(uC,uB,smoothstep(0.,.22,h)); k=mix(k,uA,smoothstep(.18,.8,h)); float s=max(dot(d,uSun),0.), day=1.-smoothstep(.75,1.,uLamp);
        if(uLamp>.8){ vec2 g=floor(d.xz/(d.y+.25)*90.); float r=fract(sin(dot(g,vec2(12.99,78.23)))*43758.5); k+=step(.9972,r)*fract(r*917.)*(1.-uCloud)*1.2*smoothstep(.1,.4,h); }
        k+=uSunC*day*(pow(s,900.)*4.+pow(s,18.)*.32)*(1.-uOver);
        if(d.y>.01){ vec2 q=d.xz/(d.y+.16); float n=texture2D(uNoise,q*.075+uT*vec2(.0022,.0009)).r*.6+texture2D(uNoise,q*.21-uT*vec2(.0014,.0026)).r*.28+texture2D(uNoise,q*.6+uT*.004).r*.12, m=smoothstep(.72-uCloud*.58,.95-uCloud*.5,n)*smoothstep(.01,.12,d.y);
          float lit=clamp((n-texture2D(uNoise,(q+uSun.xz*.35)*.075+uT*vec2(.0022,.0009)).r*.88)*2.6+.45,0.,1.); vec3 hi=mix(mix(vec3(1.),uSunC,.45)*(.55+.55*day),uC*1.5+.02,1.-day), lo=mix(uB*.62+.12*day,uB*.8,uOver); vec3 cl=mix(lo,hi,lit*(1.-uOver*.62)); k=mix(k,cl,m*.94); k+=uFlash*m*vec3(.55,.6,.8); }
        gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}` })); scene.add(this.sky); this.apply(); this.reflections(); this.makeRain(); this.makeGrass(); this.makeBits();
  }
  set(w) { this.goal = WEATHER[w] || WEATHER.clear; this.fresh = true; }
  /** mixes the light of this moment: time of day first, then what the clouds take away */
  apply() {
    const i = Math.min(1, Math.floor(this.tod)), k = this.tod - i, A = KEYS[i], B = KEYS[i + 1], n = (p) => mix(A[p], B[p], k), c = (p, o) => o.copy(A[p]).lerp(B[p], k), u = this.u, over = clamp((this.cloud - 0.45) / 0.5, 0, 1), lamps = Math.max(n("lamps"), over * 0.75 * (1 + this.rain * 0.3)), grey = over * (this.night ? 0.45 : 0.8), gc = this.tmp || (this.tmp = C("#000")); gc.copy(GREY).lerp(DARK, clamp(this.tod - 0.9, 0, 1) * 0.92).multiplyScalar(1 - 0.25 * this.rain);
    c("a", u.uA.value).lerp(gc, grey * 0.9); c("b", u.uB.value).lerp(gc, grey); c("c", u.uC.value).lerp(gc, grey * 0.8); c("sun", u.uSunC.value); const fl = clamp((lamps - 0.6) / 0.4, 0, 1), P = this.sunPos.set(...[0, 1, 2].map((j) => mix(A.pos[j], B.pos[j], k))); u.uSun.value.copy(P).normalize();
    this.sun.color.copy(u.uSunC.value).lerp(C("#eef4ff"), over * 0.7); this.sun.intensity = n("si") * (1 - over * 0.62 * (1 - clamp(this.tod - 1, 0, 1))); this.sun.shadow.intensity = mix(1, this.night ? 0.62 : 0.42, over); this.hemi.color.copy(c("h1", gc)); this.hemi.groundColor.copy(c("h2", gc)); this.hemi.intensity = n("hi") * (1 + over * 0.25) + this.flash * 2.2;
    this.scene.fog.color.copy(c("fog", gc)).lerp(u.uC.value, 0.5); this.scene.fog.near = mix(110, 45, this.rain); this.scene.fog.far = mix(330, 230, this.rain); this.r.toneMappingExposure = n("exp"); this.scene.environmentIntensity = n("env") * (1 - 0.15 * over); this.lamps = lamps; this.over = over;
    u.uCloud.value = this.cloud; u.uRain.value = this.rain; u.uWet.value = this.wet; u.uLamp.value = lamps; u.uOver.value = over; u.uFlash.value = this.flash; u.uRoof.value = (1 - clamp((lamps - 0.75) / 0.2, 0, 1)) * (1 - 0.85 * over) * (0.66 - 0.32 * lamps);
  }
  /** 0 in the sun, 1 in the shadow that the stadium roof throws on the pitch (the opening above the pitch is 129 by 89 metres, 23 metres up) */
  shade(x, z) { const s = this.u.uSun.value, k = 23 / Math.max(s.y, 0.2), st = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }; return Math.max(st(62.4, 66.8, Math.abs(x + s.x * k)), st(42.4, 46.8, Math.abs(z + s.z * k))) * this.u.uRoof.value; }
  /** what shiny things mirror: made once, and again when the weather has changed */
  reflections() { const pm = new THREE.PMREMGenerator(this.r), s = new THREE.Scene(), g = new THREE.Mesh(new THREE.CircleGeometry(300, 20), new THREE.MeshBasicMaterial({ color: "#2c4a26" })); s.add(this.sky.clone(), g); g.rotation.x = -Math.PI / 2; g.position.y = -2; if (this.lamps > 0.5) for (const [x, z] of [[-70, -55], [70, -55], [-70, 55], [70, 55]]) { const q = new THREE.Mesh(new THREE.SphereGeometry(9), new THREE.MeshBasicMaterial({ color: C("#fff").multiplyScalar(9 * this.lamps) })); q.position.set(x, 42, z); s.add(q); } const old = this.env; this.env = pm.fromScene(s, 0.02); this.scene.environment = this.env.texture; old?.dispose(); pm.dispose(); }
  makeRain() {
    const quad = (n, w) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute("sd", new THREE.InstancedBufferAttribute(Float32Array.from({ length: n * 3 }, Math.random), 3)); g.instanceCount = n; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5); return g; }, mat = (v, f) => new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, vertexShader: v, fragmentShader: f, fog: false });
    this.drops = new THREE.Mesh(quad(4200), mat(`attribute vec3 sd; uniform float uT,uRain; varying float a; varying vec2 q; void main(){ float D=9.+34.*sd.z*sd.z, h=projectionMatrix[1][1]/D, y=mod(sd.y*2.6-uT*(16.+4.*sd.x)*h,2.6)-1.3, ln=(.34+.3*uRain)*h; vec4 c=projectionMatrix*vec4(0.,0.,-D,1.); y+=position.y*ln; float x=(fract(sd.x*7.+floor((sd.y*2.6-uT*(16.+4.*sd.x)*h)/2.6)*.37)*2.4-1.2)+y*.055; q=position.xy; a=(.20+.16*uRain)*mix(1.,.55,sd.z); gl_Position=vec4((vec2(x+position.x*(.0007+.006/D),y))*c.w,c.z,c.w); }`, `varying float a; varying vec2 q; uniform float uLamp; void main(){ gl_FragColor=vec4(mix(vec3(.62,.67,.74),vec3(.80,.86,.96),uLamp),a*(1.-abs(q.x))*sin(q.y*3.1416)); }`));
    this.splash = new THREE.Mesh(quad(800), mat(`attribute vec3 sd; uniform float uT,uRain; uniform vec3 uFocus; varying float l; varying vec2 q; float h(float n){return fract(sin(n)*43758.5453);} void main(){ float k=uT*2.6+sd.x*9.; l=fract(k); float c=floor(k)+sd.y*913.; vec2 o=(vec2(h(c),h(c+7.3))-.5)*vec2(58.,40.); q=position.xy*vec2(1.,2.)-vec2(0.,1.); float r=(.02+.085*l)*(1.+uRain*.4); gl_Position=projectionMatrix*viewMatrix*vec4(uFocus.x+o.x+q.x*r,.014,uFocus.z+o.y+q.y*r,1.); }`, `varying float l; varying vec2 q; uniform float uRain; void main(){ float d=length(q), a=smoothstep(.55,.8,d)*smoothstep(1.,.86,d)+(1.-smoothstep(0.,.3,d))*step(l,.25); gl_FragColor=vec4(vec3(.86,.91,.98),a*(1.-l)*.46); }`));
    for (const m of [this.drops, this.splash]) { m.frustumCulled = false; m.renderOrder = 5; m.visible = false; this.scene.add(m); }
  }
  /** real blades around the place the camera looks at: only for close pictures */
  makeGrass() {
    const n = 9000, P = [], K = []; for (let b = 0; b < 5; b++) { const a = b * 2.4, r = 0.028 * (b % 3), x = Math.cos(a) * r, z = Math.sin(a) * r, w = 0.0052, l = 0.018; P.push(x - Math.sin(a) * w, 0, z + Math.cos(a) * w, x + Math.sin(a) * w, 0, z - Math.cos(a) * w, x + Math.cos(a) * l, 1, z + Math.sin(a) * l); K.push(0, 0, 1); }
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(P.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setAttribute("sd", new THREE.InstancedBufferAttribute(Float32Array.from({ length: n * 4 }, Math.random), 4)); g.instanceCount = n; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
    const m = new THREE.MeshLambertMaterial({ color: "#ffffff", side: THREE.DoubleSide }); m.onBeforeCompile = (s) => { Object.assign(s.uniforms, this.u); s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
      attribute vec4 sd; uniform vec3 uFocus; uniform float uT; varying vec3 vG; float ln(float d){return step(abs(d),.06);}`).replace("#include <beginnormal_vertex>", "vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>", `
      vec2 S=vec2(13.,11.), w=mod(sd.xy*S-uFocus.xz,S)-S*.5+uFocus.xz; vec2 e=abs(w-uFocus.xz)/(S*.5); float f=1.-smoothstep(.7,1.,max(e.x,e.y)), a=sd.z*6.283, h=(.026+.022*sd.w)*f; mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a)); vec3 transformed=vec3(0.); transformed.xz=w+R*position.xz*f; transformed.y=position.y*h; transformed.x+=position.y*sin(uT*2.+w.x*1.7)*.006;
      vec2 b=abs(w); float line=max(max(ln(b.x-${L.toFixed(1)}),ln(b.y-${W.toFixed(1)})),ln(w.x)); line=max(line,max(ln(b.x-${(L - 16.5).toFixed(1)})*step(b.y,20.2),ln(b.y-20.16)*step(${(L - 16.5).toFixed(1)},b.x))); line=max(line,max(ln(b.x-${(L - 5.5).toFixed(1)})*step(b.y,9.2),ln(b.y-9.16)*step(${(L - 5.5).toFixed(1)},b.x))); line=max(line,ln(length(w)-9.15)); line=max(line,ln(length(vec2(b.x-${(L - 11).toFixed(1)},w.y))-9.15)*step(b.x,${(L - 16.5).toFixed(1)})); line*=step(b.x,${(L + 0.1).toFixed(1)})*step(b.y,${(W + 0.1).toFixed(1)});
      float band=smoothstep(-.12,.12,sin((w.x+${L.toFixed(1)})*3.14159/5.25)); vG=mix(vec3(.070,.160,.028),vec3(.205,.40,.075),position.y)*mix(.8,1.13,band)*(.8+.4*sd.w); vG=mix(vG,vec3(.72,.76,.70),line*.85);`); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vG;").replace("#include <normal_fragment_begin>", "vec3 normal=normalize(vNormal), nonPerturbedNormal=normal;").replace("#include <map_fragment>", "diffuseColor.rgb=vG;"); };
    this.blades = new THREE.Mesh(g, m); this.blades.frustumCulled = false; this.blades.receiveShadow = true; this.blades.visible = false; this.scene.add(this.blades);
  }
  /** the glow around every lamp of the stadium, pos: [x, y, z, size] */
  glows(list) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute("at", new THREE.InstancedBufferAttribute(new Float32Array(list.flat()), 4)); g.instanceCount = list.length; const m = new THREE.ShaderMaterial({ uniforms: { ...this.u, map: { value: glowTexture() } }, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, vertexShader: "attribute vec4 at; uniform float uRain; varying vec2 q; void main(){ q=position.xy*.5+.5; vec4 v=viewMatrix*vec4(at.xyz,1.); v.xy+=position.xy*vec2(1.5,1.)*at.w*(1.+uRain*.5); v.z+=1.5; gl_Position=projectionMatrix*v; }", fragmentShader: "varying vec2 q; uniform sampler2D map; uniform float uLamp,uRain; void main(){ gl_FragColor=vec4(vec3(.82,.9,1.)*texture2D(map,q).a*smoothstep(.3,1.,uLamp)*(.62+.3*uRain),1.); }" });
    const M = new THREE.Mesh(g, m); M.frustumCulled = false; M.renderOrder = 4; this.scene.add(M); return M;
  }
  /** light you can see in the air: the sun coming in over the edge of the roof, or the beams of the floodlights. edges: [x, z, turn, length] of the four roof edges */
  makeRays(edges) {
    const n = 46, S = [], Q = []; for (let i = 0; i < n; i++) { const e = edges[i % edges.length], u = (Math.random() - 0.5) * e[3]; S.push(e[0] + Math.cos(e[2]) * u, e[1] - Math.sin(e[2]) * u, e[2], Math.random()); }
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute("at", new THREE.InstancedBufferAttribute(new Float32Array(S), 4)); g.instanceCount = n;
    const m = new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexShader: `attribute vec4 at; uniform vec3 uSun; uniform float uT,uLamp; varying vec2 q; varying float a;
      void main(){ q=vec2(position.x,position.y); vec3 top=vec3(at.x,22.6,at.y), dir=mix(-normalize(uSun),normalize(vec3(-at.x*.8,-24.,-at.y*.8)),step(.7,uLamp)); float len=mix(27.,21.,step(.7,uLamp)); vec3 p=top+dir*len*position.y, V=normalize(cameraPosition-p), side=normalize(cross(dir,V)); p+=side*position.x*(1.1+2.6*at.w)*(.5+position.y*.9);
        a=(.35+.65*at.w)*(.7+.3*sin(uT*.35+at.w*40.)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`, fragmentShader: `varying vec2 q; varying float a; uniform vec3 uSunC; uniform float uLamp,uOver,uRain; void main(){ float e=1.-q.x*q.x, f=smoothstep(0.,.06,q.y)*pow(1.-q.y,1.25), night=step(.7,uLamp); gl_FragColor=vec4(mix(uSunC,vec3(.80,.90,1.),night)*e*e*f*a*mix(.15*(1.-uOver),.060+.05*uRain,night),1.); }` });
    this.rays = new THREE.Mesh(g, m); this.rays.frustumCulled = false; this.rays.renderOrder = 3; this.scene.add(this.rays);
  }
  /** small things that fly: paper after a goal, blades of grass from under a boot. burst(kind, x, y, z, colours) */
  makeBits() {
    const n = (this.bitN = 420), g = new THREE.PlaneGeometry(1, 1), m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }); this.bits = new THREE.InstancedMesh(g, m, n); this.bits.frustumCulled = false; this.bits.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.bits.setColorAt(0, C("#fff")); this.bits.count = 0; this.scene.add(this.bits); this.bit = Array.from({ length: n }, () => ({ life: 0 })); this.bitAt = 0; this.bitO = new THREE.Object3D();
  }
  burst(kind, x, y, z, colours, dir = [0, 0]) {
    const paper = kind === "paper", n = paper ? 300 : kind === "slide" ? 26 : 12, R = () => Math.random() - 0.5; for (let i = 0; i < n; i++) { const b = this.bit[(this.bitAt = (this.bitAt + 1) % this.bitN)]; b.life = paper ? 5 + Math.random() * 4 : 0.7 + Math.random() * 0.5; b.paper = paper; b.s = paper ? 0.08 + Math.random() * 0.08 : 0.018 + Math.random() * 0.035;
      if (paper) { b.x = x + R() * 26; b.y = y + Math.random() * 11; b.z = z + R() * 46; b.vx = R() * 3; b.vy = 1 + Math.random() * 3; b.vz = R() * 3; } else { b.x = x + R() * 0.2; b.y = 0.04; b.z = z + R() * 0.2; b.vx = dir[0] * (0.4 + Math.random()) + R() * 1.6; b.vy = 1 + Math.random() * 2.2; b.vz = dir[1] * (0.4 + Math.random()) + R() * 1.6; }
      b.c = C(colours[(Math.random() * colours.length) | 0]); b.r = Math.random() * 6; b.w = 3 + Math.random() * 8; }
  }
  moveBits(dt) {
    let k = 0; const O = this.bitO, M = this.bits; for (const b of this.bit) { if (b.life <= 0) continue; b.life -= dt; if (b.y > 0.03) { const drag = b.paper ? 1.9 : 0.5; b.vx -= b.vx * drag * dt; b.vz -= b.vz * drag * dt; b.vy += (b.paper ? -2.4 - b.vy * 1.6 : -9.8) * dt; b.x += (b.vx + (b.paper ? Math.sin(b.r + b.life * 3) * 0.7 : 0)) * dt; b.y = Math.max(0.03, b.y + b.vy * dt); b.z += b.vz * dt; b.r += b.w * dt; } O.position.set(b.x, b.y, b.z); O.rotation.set(b.y > 0.03 ? b.r : Math.PI / 2, b.r * 0.7, 0); O.scale.set(b.s, b.s * (b.paper ? 1.5 : 2.6), 1).multiplyScalar(Math.min(1, b.life * 3)); O.updateMatrix(); M.setMatrixAt(k, O.matrix); M.setColorAt(k, b.c); k++; }
    if (k || M.count) { M.count = k; M.instanceMatrix.needsUpdate = true; M.instanceColor.needsUpdate = true; } M.visible = k > 0;
  }
  update(dt, focus, cam, far) { // far: the picture is wide, single blades would not be seen
    this.t += dt; this.moveBits(dt); const u = this.u; u.uT.value = this.t; const s = dt / 5; this.cloud += clamp(this.goal[0] - this.cloud, -s, s); this.rain += clamp(this.goal[1] - this.rain, -s, s); this.wet += clamp(Math.min(1, this.rain * 1.6) - this.wet, -dt / 40, dt / 9);
    if (this.fresh && Math.abs(this.goal[0] - this.cloud) + Math.abs(this.goal[1] - this.rain) < 0.01) { this.fresh = false; this.reflections(); }
    this.flash = Math.max(0, this.flash - dt * 3.5); if (this.rain > 0.8 && Math.random() < dt / 17) { this.flash = 1; this.onThunder?.(); }
    this.apply(); u.uFocus.value.copy(focus); this.drops.visible = this.splash.visible = this.rain > 0.02; this.drops.geometry.instanceCount = Math.round(4200 * this.rain); this.splash.geometry.instanceCount = Math.round(800 * this.rain); this.blades.visible = !far; this.sky.position.set(cam.x, 0, cam.z);
  }
}

/** glow around bright things and a touch of lens blur at the edges. Works on a quarter-size copy of the finished picture, so it stays cheap */
export class Finish {
  constructor(r) {
    this.r = r; this.on = true; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.scene = new THREE.Scene(); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad); this.size = new THREE.Vector2(); this.rt = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }));
    const V = "varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }", mat = (u, f, o) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: V, fragmentShader: "varying vec2 v; uniform sampler2D t; uniform vec2 s; " + f, depthTest: false, depthWrite: false, toneMapped: false, ...o });
    this.down = mat({ t: { value: null }, s: { value: new THREE.Vector2() } }, "void main(){ gl_FragColor=.25*(texture2D(t,v+s)+texture2D(t,v-s)+texture2D(t,v+s*vec2(1.,-1.))+texture2D(t,v+s*vec2(-1.,1.))); }");
    this.blur = mat({ t: { value: null }, s: { value: new THREE.Vector2() } }, "void main(){ gl_FragColor=texture2D(t,v)*.227+(texture2D(t,v+s*1.385)+texture2D(t,v-s*1.385))*.316+(texture2D(t,v+s*3.23)+texture2D(t,v-s*3.23))*.0703; }");
    this.out = mat({ t: { value: null }, f: { value: null }, s: { value: new THREE.Vector2() }, k: { value: new THREE.Vector3(0.55, 0.5, 0) }, warm: { value: 0 } }, `uniform sampler2D f; uniform vec3 k; uniform float warm; void main(){ vec3 b=texture2D(t,v).rgb, c=texture2D(f,v).rgb; vec2 q=abs(v-.5)*2.;
      float e=mix(smoothstep(.62,1.,q.y),smoothstep(.34,1.02,length(q*vec2(.80,.92))),k.z)*k.y; c=mix(c,b,e); // lens: sharp in the middle, soft around it
      c+=max(b-.62,0.)*k.x*2.1*(1.-c*.45); // light spills over
      float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.13); // richer colour
      c=mix(c,c*c*(3.-2.*c),.22); // film curve: deeper darks, gentle highlights
      c+=mix(vec3(-.010,.002,.026),vec3(.028,.010,-.020)*(1.+warm),smoothstep(.12,.75,l))*(1.-l*.35); // cool shadows, warm light
      c*=1.-smoothstep(.72,1.5,length(q))*.30; gl_FragColor=vec4(c,1.); }`, {});
  }
  /** close: 1 for a close-up (blur all around), 0 for the wide picture (blur at the top and the bottom only) */
  render(scene, cam, close = 0, lamps = 1, warm = 0) {
    const R = this.r; R.render(scene, cam); if (!this.on) return; const S = R.getDrawingBufferSize(this.size), w = S.x, h = S.y;
    if (this.full?.image.width !== w || this.full.image.height !== h) { this.full?.dispose(); this.full = new THREE.FramebufferTexture(w, h); this.full.minFilter = this.full.magFilter = THREE.LinearFilter; for (const t of this.rt) t.setSize(Math.max(1, w >> 2), Math.max(1, h >> 2)); }
    R.copyFramebufferToTexture(this.full); const auto = R.autoClear, sh = R.shadowMap.autoUpdate, nu = R.shadowMap.needsUpdate; R.autoClear = false; R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = false; const go = (m, t, x, y, to) => { m.uniforms.t.value = t; m.uniforms.s.value.set(x, y); this.quad.material = m; R.setRenderTarget(to); R.render(this.scene, this.cam); }, [A, B] = this.rt;
    go(this.down, this.full, 1 / w, 1 / h, A); go(this.blur, A.texture, 4 / w, 0, B); go(this.blur, B.texture, 0, 4 / h, A); go(this.blur, A.texture, 9 / w, 0, B); go(this.blur, B.texture, 0, 9 / h, A); this.out.uniforms.k.value.set(0.2 + 0.42 * lamps, mix(0.5, 0.92, close), close); this.out.uniforms.f.value = this.full; this.out.uniforms.warm.value = warm; go(this.out, A.texture, 0, 0, null); R.autoClear = auto; R.shadowMap.autoUpdate = sh; R.shadowMap.needsUpdate = nu;
  }
  dispose() { this.full?.dispose(); this.rt.forEach((t) => t.dispose()); }
}
