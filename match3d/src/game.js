// The playable 3D match: runs the engine at a fixed step, draws it smoothly, handles cameras, controls, replays and the match HUD.
import * as THREE from "three";
import { Match, DT, L, W } from "./engine.js";
import { BodyKit } from "./body.js";
import { paintKit } from "./kit.js";
import { Stadium } from "./scene.js";
import { matchKits, keeperKit, lookOf, kitColour } from "./looks.js";
import { Sound } from "./sound.js";
import { parseStyles } from "./squad.js";
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, ang = (a, b, t) => { let d = (b - a) % 6.28318; if (d > 3.14159) d -= 6.28318; if (d < -3.14159) d += 6.28318; return a + d * t; }, rel = (a) => { a %= 6.28318; return a > 3.14159 ? a - 6.28318 : a < -3.14159 ? a + 6.28318 : a; };
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
let sharedKit = null;

export class Game {
  /** cfg: {home, away (engine teams), clubs:[name,name], lam:[h,a], seed, minutes, time, side: null|0|1, onEnd, onExit} */
  constructor(root, cfg) { this.root = root; this.cfg = cfg; this.speed = 1; this.paused = false; this.cam = cfg.side == null ? "tv" : "play"; this.keys = {}; this.acc = 0; this.rec = []; this.replay = null; this.feed = []; this.shootHold = null; this.dead = false; }

  async start() {
    const { root, cfg } = this; root.innerHTML = hudHtml(cfg); root.classList.add("txg"); this.$ = (s) => root.querySelector(s); const note = (t) => (this.$(".txg-load p").textContent = t); await new Promise((r) => setTimeout(r, 30));
    try { this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: !!cfg.test }); } catch { throw new Error("This browser could not start 3D graphics (WebGL). Turn on hardware acceleration in the browser settings, or try Chrome or Edge."); }
    const R = this.renderer; R.toneMapping = THREE.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; this.ratio = Math.min(window.devicePixelRatio || 1, 1.5); R.setPixelRatio(this.ratio); this.$(".txg-view").prepend(R.domElement);
    this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(26, 16 / 9, 0.3, 700); this.camP = new THREE.Vector3(0, 24, 64); this.camT = new THREE.Vector3(0, 0, 0); this.fov = 26;
    this.kits = matchKits(cfg.clubs[0], cfg.clubs[1], cfg.homeKit); this.gk = [keeperKit(...this.kits, 0), keeperKit(...this.kits, 1)]; this.colours = this.kits.map(kitColour);
    note("Building the stadium"); await frame(); this.stadium = new Stadium(this.scene, R, { time: cfg.time, home: this.kits[0].shirt, home2: this.kits[0].trim, away: this.kits[1].shirt, homeName: cfg.clubs[0], awayName: cfg.clubs[1] });
    note("Loading player bodies and motion capture"); await frame(); if (!sharedKit) sharedKit = new BodyKit(window.TXI_BODY); const kit = sharedKit; await kit.loadTextures(R); if (this.dead) return;
    this.match = new Match({ home: cfg.home, away: cfg.away, seed: cfg.seed, minutes: cfg.minutes }); const M = this.match; this.models = [];
    for (const p of M.all) { if (p.k % 4 === 0) { note(`Dressing the players: ${M.teams[p.team].name}`); await frame(); if (this.dead) return; } const k = p.gk ? this.gk[p.team] : this.kits[p.team], look = lookOf(p.src || p, p.gk, k), m = kit.createPlayer(look, paintKit({ ...k, boots: look.boots }, p.name, p.num, kit.clothAO)); this.scene.add(m.root); this.models.push(m); p.model = m; this.scene.add((m.tag = numberTag(k, p.num))); }
    const rk = { shirt: "#111827", trim: "#facc15", shorts: "#111827", socks: "#111827", pattern: "" }; this.ref = kit.createPlayer({ skin: 0, tint: [0.95, 0.88, 0.82], hair: "short04", hairColor: "#2b1b12", beard: 0, trim: rk.trim, scale: 1.02, shape: {} }, paintKit(rk, "", "", kit.clothAO)); this.scene.add(this.ref.root); this.refS = { x: -6, z: -8, yaw: 0, v: 0 };
    this.ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.54, 40), new THREE.MeshBasicMaterial({ color: "#facc15", transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide })); this.ring.rotation.x = -Math.PI / 2; this.ring.position.y = 0.02; this.ring.visible = false; this.scene.add(this.ring);
    if (cfg.side != null) { M.control = { team: cfg.side, player: M.teams[cfg.side].players[9], x: 0, z: 0, sprint: false, pass: false, through: false, lob: false, shoot: null, tackle: false }; }
    this.ballQ = new THREE.Quaternion(); this.ballV = new THREE.Vector3(); this.sound = new Sound(); this.bind(); this.resize(); note("Kick-off"); this.camera.position.copy(this.camP); this.tick(0.001, true); await R.compileAsync?.(this.scene, this.camera).catch(() => {}); this.$(".txg-load").remove(); this.$(".txg-ctl").inert = false; this.sound.whistle(1); this.say("Kick-off. " + (cfg.side == null ? "Sit back and watch, or press 4x to speed up." : "You control the player with the yellow ring."));
    this.last = performance.now(); if (!cfg.test) this.loop();
  }
  loop = () => { if (this.dead) return; this.raf = requestAnimationFrame(this.loop); const n = performance.now(), dt = Math.min(0.1, (n - this.last) / 1000); this.last = n; if (document.hidden) return; this.tick(dt); this.adapt(dt); };
  adapt(dt) { // keep the picture smooth on laptops: lower or raise the internal resolution to match the machine
    this.ft = (this.ft ?? 0.0166) * 0.95 + dt * 0.05; this.adaptT = (this.adaptT || 0) + dt; if (this.adaptT < 1.5) return; this.adaptT = 0; const max = Math.min(window.devicePixelRatio || 1, 1.5); let r = this.ratio; if (this.ft > 0.024) r = Math.max(0.55, r * 0.86); else if (this.ft < 0.0175 && r < max) r = Math.min(max, r * 1.08); if (Math.abs(r - this.ratio) > 0.01) { this.ratio = r; this.renderer.setPixelRatio(r); }
    if (this.ft > 0.034 && this.ratio <= 0.6 && !this.lowShadow) { this.lowShadow = true; const s = this.stadium.sun.shadow; s.mapSize.set(1024, 1024); s.map?.dispose(); s.map = null; }
  }

  // ------------------------------------------------------------ one frame
  tick(dt, first) {
    const M = this.match, run = !this.paused && !this.replay; let steps = 0;
    if (run) { this.input(); this.acc += dt * this.speed; const cap = this.speed > 1 ? 14 : 4; while (this.acc >= DT && steps < cap && M.phase !== "stopped") { M.step(); this.acc -= DT; steps++; this.consume(); } if (steps === cap) this.acc = 0; }
    if (this.replay) { this.drawReplay(dt); return; }
    const a = clamp(this.acc / DT, 0, 1), b = M.ball, bx = lerp(b.px ?? b.x, b.x, a), by = lerp(b.py ?? b.y, b.y, a), bz = lerp(b.pz ?? b.z, b.z, a), g = run ? dt * this.speed : 0;
    for (const p of M.all) this.pose(p, a, g, bx, bz);
    this.poseRef(g, bx, bz);
    const mv = this.ballV.set(bx - (this.bx ?? bx), by - (this.by ?? by), bz - (this.bz ?? bz)); if (mv.length() < 3) { const d = Math.hypot(mv.x, mv.z); if (d > 1e-4) { const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(mv.z / d, 0, -mv.x / d), d / 0.11); this.stadium.ball.quaternion.premultiply(q); } } this.bx = bx; this.by = by; this.bz = bz;
    this.cameraMove(first ? 9 : dt, bx, by, bz); this.stadium.excite = M.phase === "over" ? 0.6 : this.goalT > 0 ? 1 : clamp(0.1 + (Math.abs(bx) - 25) / 50, 0.1, 0.55) + (b.shot ? 0.35 : 0); this.goalT = Math.max(0, (this.goalT || 0) - g);
    this.stadium.update(dt, this.tmpB ? this.tmpB.set(bx, by, bz) : (this.tmpB = new THREE.Vector3(bx, by, bz)), { x: clamp(this.camT.x, -36, 36), z: clamp(this.camT.z * 0.6, -14, 14) }); this.lods();
    for (const p of M.all) { const g = p.model.tag; g.visible = this.cam === "top"; g.position.set(p.model.root.position.x, 2.2, p.model.root.position.z); } const c = M.control; this.ring.visible = !!c && M.phase === "live"; if (c && c.player) { const m = c.player.model.root.position; this.ring.position.set(m.x, 0.02, m.z); }
    if (run) this.record(); this.sound.crowd(this.stadium.u.uExcite.value); this.renderer.render(this.scene, this.camera); this.hudT = (this.hudT || 0) + dt; if (this.hudT > 0.1 || first) { this.hudT = 0; this.hud(); }
  }
  pose(p, a, g, bx, bz) {
    const m = p.model, x = lerp(p.px_, p.x, a), z = lerp(p.pz_, p.z, a), yaw = ang(p.pyaw ?? p.yaw, p.yaw, a), v = Math.hypot(p.vx, p.vz); m.root.position.set(x, 0, z); m.root.rotation.y = Math.PI / 2 - yaw;
    const D = p.dive, M = this.match; let dive = null; if (D) { const k = D.t / Math.max(D.T, 0.15); dive = { k: D.flat ? 0 : k < 1 ? k : 1 + clamp((D.t - D.T) / 0.4, 0, 1), side: -Math.sign(D.dz) * Math.sign(Math.cos(yaw) || 1), h: clamp(D.h / 2.4, 0, 1) }; if (D.t > D.T + 0.75) dive.out = clamp((D.t - D.T - 0.75) / 0.5, 0, 1); if (D.flat) dive = null; }
    const celebrate = M.phase === "dead" && M.dead.scorer && !M.dead.placed && p.team === M.dead.scorer.team, holdThrow = M.phase === "dead" && M.dead.type === "throw" && M.dead.taker === p && Math.hypot(p.x - M.dead.x, p.z - M.dead.z) < 0.9;
    m.update({ speed: D || p.slide ? 0 : v, moveYaw: v > 0.6 ? -rel(Math.atan2(p.vz, p.vx) - yaw) : 0, look: -rel(Math.atan2(bz - z, bx - x) - yaw), lookDown: M.ball.owner === p && !p.hands ? 0.28 : 0.04, dt: g, accel: p.acc || 0, turn: -(p.turn || 0) / DT, ready: p.gk && Math.abs(bx - x) < 34 && !D ? 0.75 : p.team !== (M.ball.owner?.team ?? -1) && M.ball.owner && Math.hypot(bx - x, bz - z) < 5 ? 0.5 : 0, dive, arms: celebrate ? 1.15 : holdThrow ? 2.7 : p.hands ? 0 : p.catchT > 0 ? 2.5 : 0, hold: p.hands || holdThrow });
    if (p.catchT > 0) p.catchT -= g; m.root.rotation.x = 0; m.root.rotation.order = "YXZ"; m.root.rotation.x = m.lean; m.root.rotation.z = m.bank;
  }
  poseRef(g, bx, bz) { const r = this.refS, tx = clamp(bx * 0.86 - 7, -44, 44), tz = clamp(bz * 0.55 - 9, -26, 26), dx = tx - r.x, dz = tz - r.z, d = Math.hypot(dx, dz), w = d > 2.5 ? Math.min(6.4, d * 0.7) : 0; r.v += clamp(w - r.v, -6 * g, 5 * g); if (d > 0.1) { r.x += (dx / d) * r.v * g; r.z += (dz / d) * r.v * g; } for (const p of this.match.all) { const ex = r.x - p.x, ez = r.z - p.z, e = Math.hypot(ex, ez); if (e < 0.75 && e > 0) { r.x = p.x + (ex / e) * 0.75; r.z = p.z + (ez / e) * 0.75; } } const yaw = r.v > 1.2 ? Math.atan2(dz, dx) : Math.atan2(bz - r.z, bx - r.x); r.yaw = ang(r.yaw, yaw, Math.min(1, g * 6)); this.ref.root.position.set(r.x, 0, r.z); this.ref.root.rotation.y = Math.PI / 2 - r.yaw; this.ref.update({ speed: r.v, moveYaw: 0, look: -rel(Math.atan2(bz - r.z, bx - r.x) - r.yaw), dt: g }); }
  lods() { const c = this.camera.position, k = 26 / this.camera.fov, l = this.models.map((m) => [m, m.root.position.distanceTo(c) / k]).sort((a, b) => a[1] - b[1]); l.forEach(([m, d], i) => m.setLod(d < 24 && i < 9 ? 0 : 1)); this.ref.setLod(1); }

  // ------------------------------------------------------------ cameras
  cameraMove(dt, bx, by, bz) {
    const M = this.match, m = this.cam, s = 1 - Math.exp(-dt * (m === "close" ? 3.2 : 2.6)), P = this.tP || (this.tP = new THREE.Vector3()), T = this.tT || (this.tT = new THREE.Vector3()); let fov = 24; const lead = clamp(M.ball.vx * 0.25, -5, 5), box = clamp((Math.abs(bx) - 26) / 18, 0, 1);
    if (m === "tv" || m === "play") { const near = m === "play" ? 1 : 0; T.set(clamp(bx + lead, -40, 40), 0.6, bz * 0.55 - 1); P.set(clamp(bx * 0.86 + lead * 0.5, -38, 38), 17.5 - near, W + 27); fov = (near ? 17.5 : 18.5) - box * 2.5; }
    else if (m === "close") { T.set(clamp(bx + lead, -46, 46), 1.0, bz * 0.8); P.set(clamp(bx * 0.95, -46, 46), 6.4, clamp(bz + 21, 12, W + 7)); fov = 27; }
    else if (m === "player") { const p = this.follow(); const q = p.model.root.position, y = this.camYaw = ang(this.camYaw ?? p.yaw, Math.atan2(bz - q.z, bx - q.x), Math.min(1, dt * 1.6)); P.set(q.x - Math.cos(y) * 6.2, 2.7, q.z - Math.sin(y) * 6.2); T.set(q.x + Math.cos(y) * 7, 1.1, q.z + Math.sin(y) * 7); fov = 48; }
    else if (m === "top") { T.set(bx * 0.25, 0, bz * 0.1); P.set(bx * 0.25, 92, bz * 0.1 + 9); fov = 43; }
    else if (m === "free") { const f = this.freeCam || (this.freeCam = { a: 0.6, e: 0.35, d: 26 }); T.set(bx, 0.8, bz); P.set(bx + Math.sin(f.a) * Math.cos(f.e) * f.d, 0.8 + Math.sin(f.e) * f.d, bz + Math.cos(f.a) * Math.cos(f.e) * f.d); fov = 34; }
    this.camP.lerp(P, s); this.camT.lerp(T, Math.min(1, s * 1.25)); this.fov += (fov - this.fov) * s; const c = this.camera; c.position.copy(this.camP); c.lookAt(this.camT); const asp = c.aspect < 1.2 ? 1.2 / c.aspect : 1; if (Math.abs(c.fov - this.fov * asp) > 0.01) { c.fov = Math.min(75, this.fov * asp); c.updateProjectionMatrix(); }
  }
  follow() { const M = this.match; if (M.control?.player) return M.control.player; if (M.ball.owner) this.fol = M.ball.owner; return this.fol || M.teams[0].players[9]; }
  snap() { this.cameraMove(9, this.match.ball.x, 0.1, this.match.ball.z); }

  // ------------------------------------------------------------ engine events -> animation, sound, text
  consume() {
    const M = this.match, K = sharedKit.clips;
    for (const e of M.outbox) {
      const m = e.p?.model;
      if (e.type === "act") {
        const foot = e.foot === "L" ? "L" : "", kick = (n, dur) => { const c = K[n + foot], ct = c.contact / c.fps, rate = 1.25; m.play(n + foot, { from: Math.max(0, ct - e.c * rate), to: ct + dur, rate, fadeIn: Math.min(0.09, e.c * 0.6), fadeOut: 0.22 }); };
        if (e.kind === "pass") kick("kickD", 0.16); else if (e.kind === "long" || e.kind === "punt") kick("kickE", 0.3); else if (e.kind === "shot") kick("kickF", 0.36);
        else if (e.kind === "throwin" || e.kind === "throw") m.play("throw", { from: 0.35, to: 1.0, rate: 1.3, fadeIn: 0.1 });
        else if (e.kind === "jump") m.play("jump", { from: 0.52, to: 1.05, rate: 1.25, fadeIn: 0.1, fadeOut: 0.3 });
        else if (e.kind === "slide") m.play("slide", { from: 0.3, to: 0.83, rate: 1.7, fadeIn: 0.12, hold: 0.45, fadeOut: 0.35 });
        else if (e.kind === "fall") m.play("knock", { from: 0.1, rate: 1.1, fadeIn: 0.08, hold: 1.0, fadeOut: 0.6 });
        else if (e.kind === "catch") e.p.catchT = 0.5;
      } else if (e.type === "beaten") m.play("hit", { rate: 0.9, fadeIn: 0.1, fadeOut: 0.25 });
      else if (e.type === "kick") this.sound.kick(e.v); else if (e.type === "net") { this.stadium.netHit(e); this.sound.net(); } else if (e.type === "cut") { this.wipe(); this.cutNow = true; }
      else this.story(e);
    }
    M.outbox.length = 0; if (this.cutNow) { this.cutNow = false; for (const p of M.all) p.model.stop(0.01); this.snap(); }
  }
  wipe() { const w = this.$(".txg-wipe"); w.classList.remove("on"); void w.offsetWidth; w.classList.add("on"); }
  say(t, cls = "") { const f = this.$(".txg-feed"), d = document.createElement("div"); d.className = cls; d.innerHTML = t; f.prepend(d); while (f.children.length > 4) f.lastChild.remove(); }
  story(e) {
    const M = this.match, T = (i) => esc(M.teams[i].name), n = (p) => `<b>${esc(p.name)}</b>`, min = `<i>${e.min}'</i> `, pct = (x) => Math.round(x * 100) + "%";
    if (e.type === "goal") { this.goalT = 6; this.sound.goal(); this.banner(e); this.say(`${min}<b>GOAL!</b> ${e.own ? `Own goal by ${n(e.p)}` : n(e.p)}, ${T(e.team)}. ${e.score[0]}-${e.score[1]}.${e.shot ? ` A chance like that goes in ${pct(e.shot.xg)} of the time.` : ""}`, "goal"); if (this.speed <= 2 && !this.cfg.test) setTimeout(() => this.startReplay(), 2300); }
    else if (e.type === "save") { this.sound.ooh(); this.say(`${min}${n(e.p)} ${e.hold ? "holds" : "saves"} from ${n(e.shot.p)} (${pct(e.shot.xg)} chance).`); } else if (e.type === "post") { this.sound.post(); this.say(`${min}Off the woodwork!`); }
    else if (e.type === "shot") { setTimeout(() => { if (e.shot.res === "off" && !this.dead) { this.sound.ooh(); this.say(`${min}${n(e.p)} misses from ${Math.round(e.d)} m (${pct(e.xg)} chance).`); } }, 1300 / this.speed); }
    else if (e.type === "tackle") { if (Math.random() < 0.5) this.say(`${min}${n(e.p)} wins the ball from ${n(e.on)}.`); } else if (e.type === "foul") { this.sound.whistle(0.4); this.say(`${min}${e.pen ? "<b>Penalty!</b> " : ""}Foul by ${n(e.p)} on ${n(e.on)}.${e.card ? ' <span class="card"></span> Yellow card.' : ""}`); }
    else if (e.type === "offside") { this.sound.whistle(0.4); this.say(`${min}Offside, ${n(e.p)}.`); } else if (e.type === "corner") this.say(`${min}Corner to ${T(e.team)}.`);
    else if (e.type === "half") { this.sound.whistle(2); this.say(`Half-time: ${T(0)} ${M.score[0]}-${M.score[1]} ${T(1)}. The teams change ends.`); this.flash("HALF-TIME", `${M.score[0]} - ${M.score[1]}`); }
    else if (e.type === "full") { this.sound.whistle(3); this.flash("FULL-TIME", `${M.score[0]} - ${M.score[1]}`); setTimeout(() => !this.dead && this.cfg.onEnd?.(M, this), this.cfg.test ? 0 : 2600); }
  }
  banner(e) { this.flash(e.own ? "OWN GOAL" : "GOAL", `${esc(e.p.name)} ${e.min}'`, this.colours[e.team]); }
  flash(a, b, c) { const f = this.$(".txg-flash"); f.innerHTML = `<strong>${a}</strong><span>${b}</span>`; f.style.setProperty("--c", c || "#10b981"); f.classList.remove("on"); void f.offsetWidth; f.classList.add("on"); }

  // ------------------------------------------------------------ replay: the last seconds of poses, seen from another angle in slow motion
  record() { const n = this.models.length, F = { b: [this.bx, this.by, this.bz], q: this.stadium.ball.quaternion.toArray(), p: new Float32Array(n * 6), m: [] }; this.models.forEach((m, i) => { const r = m.root; F.p.set([r.position.x, r.position.z, r.rotation.x, r.rotation.y, r.rotation.z, 0], i * 6); F.m.push(m.skel.boneMatrices.slice()); }); this.recT = (this.recT || 0) + 1; this.rec.push(F); if (this.rec.length > 330) this.rec.shift(); }
  startReplay() { if (this.dead || this.replay || this.paused || this.rec.length < 60) return; const s = this.match.shots.at(-1), sd = Math.sign(this.match.dead?.scorer ? this.rec.at(-60).b[0] : 1); let end = this.rec.length - 1; for (let i = this.rec.length - 1; i > 0; i--) if (Math.abs(this.rec[i].b[0]) < L) { end = Math.min(this.rec.length - 1, i + 35); break; } this.replay = { f: Math.max(0, end - 190), end, sd: Math.sign(this.rec[end].b[0]) || sd, view: (s?.min || 0) % 2 }; this.wipe(); this.$(".txg-replay").hidden = false; }
  endReplay() { if (!this.replay) return; this.replay = null; this.$(".txg-replay").hidden = true; this.wipe(); this.rec.length = 0; this.snap(); }
  drawReplay(dt) {
    const R = this.replay; R.f += dt * 60 * 0.5; if (R.f >= R.end) { this.endReplay(); return; } const i = Math.floor(R.f), A = this.rec[i], B = this.rec[Math.min(i + 1, this.rec.length - 1)], u = R.f - i, b = A.b.map((v, k) => lerp(v, B.b[k], u));
    this.models.forEach((m, k) => { const o = k * 6, r = m.root; r.position.set(lerp(A.p[o], B.p[o], u), 0, lerp(A.p[o + 1], B.p[o + 1], u)); r.rotation.set(A.p[o + 2], ang(A.p[o + 3], B.p[o + 3], u), A.p[o + 4]); const M = m.skel.boneMatrices, a = A.m[k], c = B.m[k]; for (let q = 0; q < M.length; q++) M[q] = a[q] + (c[q] - a[q]) * u; });
    this.stadium.ball.quaternion.fromArray(A.q); const c = this.camera, x = b[0]; if (R.view === 0) { c.position.set(R.sd * (L + 6.5), 3.4, clamp(b[2] * 0.4, -5, 5) + 5.5); c.lookAt(x, 0.8, b[2]); c.fov = 36; } else { c.position.set(lerp(x, R.sd * 38, 0.5), 3.2, clamp(b[2] + 13, 6, 32)); c.lookAt(x, 0.9, b[2]); c.fov = 34; } c.updateProjectionMatrix();
    this.stadium.update(dt * 0.5, this.tmpB.set(...b), { x: clamp(x, -36, 36), z: clamp(b[2] * 0.6, -14, 14) }); this.lods(); this.ring.visible = false; for (const m of this.models) m.tag.visible = false; this.renderer.render(this.scene, c);
  }

  // ------------------------------------------------------------ HUD
  hud() {
    const M = this.match, $ = this.$; $(".txg-s0").textContent = M.score[0]; $(".txg-s1").textContent = M.score[1]; $(".txg-min").textContent = M.phase === "over" ? "FT" : `${Math.max(1, M.minute)}'`;
    const o = M.control?.player || M.ball.owner; if (o && o !== this.card) { this.card = o; const s = o.src || o, f = s.face || [], gk = o.gk, lab = gk ? ["DIV", "HAN", "KIC", "REF", "SPD", "POS"] : ["PAC", "SHO", "PAS", "DRI", "DEF", "PHY"], st = Array.isArray(s.styles) ? s.styles : parseStyles(s.styles); $(".txg-card").innerHTML = `<div class="ov" style="--c:${this.colours[o.team]}">${o.ovr}<small>${o.label}</small></div><div><b>${esc(o.name)}</b><em>${o.foot === "L" ? "Left" : "Right"} foot · weak foot ${"★".repeat(s.wf || 3)}${"☆".repeat(5 - (s.wf || 3))}</em><div class="six">${lab.map((l, i) => `<span>${l}<b>${f[i] ?? "-"}</b></span>`).join("")}</div>${st.length ? `<p>${st.slice(0, 3).map((x) => esc(x.name) + (x.plus ? "+" : "")).join(" · ")}</p>` : ""}</div>`; }
    if (o) $(".txg-sta").style.width = `${Math.round(o.sta * 100)}%`;
    const pr = liveOdds(this.cfg.lam, M.score, clamp(M.live / M.playTime, 0, 1), this.cfg.probs); ["h", "d", "a"].forEach((k, i) => { const e = $(`.txg-odds .${k}`); e.style.flexGrow = Math.max(pr[i], 0.02); e.textContent = pr[i] > 0.09 ? Math.round(pr[i] * 100) + "%" : ""; });
    const c = $(".txg-radar"), g = c.getContext("2d"), w = c.width, h = c.height, X = (x) => ((x + L + 2) / (2 * L + 4)) * w, Z = (z) => ((z + W + 2) / (2 * W + 4)) * h; g.clearRect(0, 0, w, h); g.fillStyle = "rgba(6,40,28,.72)"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(255,255,255,.45)"; g.lineWidth = 1.5; g.strokeRect(X(-L), Z(-W), X(L) - X(-L), Z(W) - Z(-W)); g.beginPath(); g.moveTo(X(0), Z(-W)); g.lineTo(X(0), Z(W)); g.stroke(); g.beginPath(); g.arc(X(0), Z(0), (9.15 / (2 * L + 4)) * w, 0, 7); g.stroke(); for (const s of [-1, 1]) g.strokeRect(X(s > 0 ? L - 16.5 : -L), Z(-20.16), X(16.5) - X(0), Z(20.16) - Z(-20.16));
    for (const p of M.all) { g.beginPath(); g.arc(X(p.x), Z(p.z), p === M.control?.player ? 7 : 5, 0, 7); g.fillStyle = p.gk ? this.gk[p.team].shirt : this.colours[p.team]; g.fill(); g.strokeStyle = p === M.control?.player ? "#facc15" : "rgba(255,255,255,.85)"; g.lineWidth = p === M.control?.player ? 3 : 1.2; g.stroke(); } g.beginPath(); g.arc(X(M.ball.x), Z(M.ball.z), 3.6, 0, 7); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = "#000"; g.lineWidth = 1; g.stroke();
  }

  // ------------------------------------------------------------ controls
  bind() {
    const root = this.root, on = (t, e, f, o) => { t.addEventListener(e, f, o); (this.offs = this.offs || []).push(() => t.removeEventListener(e, f, o)); };
    on(window, "resize", () => this.resize()); this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(this.$(".txg-view")); on(document, "fullscreenchange", () => setTimeout(() => this.resize(), 60));
    const typing = (e) => /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && e.target.type !== "range"; const used = /^(Arrow|Space|Key[WASDJKLIQP]|Shift|Escape)/;
    on(window, "keydown", (e) => { if (typing(e) || !root.isConnected || root.offsetParent === null) return; if (used.test(e.code) && e.code !== "Escape") e.preventDefault(); if (this.replay) { this.endReplay(); return; } if (e.repeat) return; this.keys[e.code] = true; const c = this.match.control; if (e.code === "KeyP") this.toggle(); if (!c) return; const own = this.match.ball.owner === c.player; if (e.code === "KeyJ") own ? (c.pass = true) : this.match.switchPlayer(); if (e.code === "KeyI") c.through = own; if (e.code === "KeyL") c.lob = own; if (e.code === "KeyQ") this.match.switchPlayer(); if (e.code === "KeyK" || e.code === "Space") own ? (this.shootHold = performance.now()) : (c.tackle = true); });
    on(window, "keyup", (e) => { this.keys[e.code] = false; if ((e.code === "KeyK" || e.code === "Space") && this.shootHold) { if (this.match.control) this.match.control.shoot = clamp((performance.now() - this.shootHold) / 900, 0.1, 1); this.shootHold = null; } }); on(window, "blur", () => (this.keys = {}));
    root.querySelectorAll("[data-cam]").forEach((b) => on(b, "click", () => this.setCam(b.dataset.cam))); root.querySelectorAll("[data-spd]").forEach((b) => on(b, "click", () => { this.speed = +b.dataset.spd; root.querySelectorAll("[data-spd]").forEach((x) => x.classList.toggle("on", x === b)); }));
    on(this.$(".txg-pause"), "click", () => this.toggle()); on(this.$(".txg-skip"), "click", () => this.skip()); on(this.$(".txg-mute"), "click", (e) => { const m = this.sound.toggle(); e.currentTarget.textContent = m ? "Sound off" : "Sound on"; }); on(this.$(".txg-full"), "click", () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen?.())); on(this.$(".txg-exit"), "click", () => { if (document.fullscreenElement) document.exitFullscreen(); this.cfg.onExit?.(); });
    const v = this.$(".txg-view"); let drag = null; on(v, "pointerdown", (e) => { if (this.replay) { this.endReplay(); return; } if (this.cam === "free") drag = [e.clientX, e.clientY]; }); on(window, "pointermove", (e) => { if (!drag) return; const f = this.freeCam; f.a -= (e.clientX - drag[0]) * 0.006; f.e = clamp(f.e + (e.clientY - drag[1]) * 0.005, 0.06, 1.45); drag = [e.clientX, e.clientY]; }); on(window, "pointerup", () => (drag = null)); on(v, "wheel", (e) => { if (this.cam !== "free") return; e.preventDefault(); this.freeCam.d = clamp(this.freeCam.d * (1 + Math.sign(e.deltaY) * 0.1), 5, 70); }, { passive: false }); this.setCam(this.cam);
  }
  setCam(c) { this.cam = c; this.root.querySelectorAll("[data-cam]").forEach((b) => b.classList.toggle("on", b.dataset.cam === c || (c === "play" && b.dataset.cam === "tv"))); if (this.match) this.snap(); }
  toggle() { this.paused = !this.paused; this.$(".txg-pause").textContent = this.paused ? "Resume" : "Pause"; }
  input() {
    const c = this.match.control; if (!c) return; const k = this.keys; let x = (k.ArrowRight || k.KeyD ? 1 : 0) - (k.ArrowLeft || k.KeyA ? 1 : 0), z = (k.ArrowDown || k.KeyS ? 1 : 0) - (k.ArrowUp || k.KeyW ? 1 : 0), sp = k.ShiftLeft || k.ShiftRight; const g = navigator.getGamepads?.()[0];
    if (g) { if (Math.hypot(g.axes[0], g.axes[1]) > 0.22) { x = g.axes[0]; z = g.axes[1]; } sp = sp || g.buttons[7]?.pressed; const P = (this.pad = this.pad || {}), own = this.match.ball.owner === c.player, hit = (i) => { const d = g.buttons[i]?.pressed, r = d && !P[i]; P[i] = d; return r; }; if (hit(0)) own ? (c.pass = true) : this.match.switchPlayer(); if (hit(3)) c.through = own; if (hit(2)) c.lob = own; if (hit(4)) this.match.switchPlayer(); const s = g.buttons[1]?.pressed; if (s && !this.padS) { this.padS = performance.now(); if (!own) c.tackle = true; } if (!s && this.padS) { if (own) c.shoot = clamp((performance.now() - this.padS) / 900, 0.1, 1); this.padS = 0; } }
    if (this.cam === "player") { const p = c.player, y = this.camYaw ?? p.yaw, f = -z, r = x; x = Math.cos(y) * f - Math.sin(y) * r; z = Math.sin(y) * f + Math.cos(y) * r; } c.x = x; c.z = z; c.sprint = !!sp;
  }
  skip() { if (this.match.phase === "over") return; this.endReplay(); this.match.control = null; this.match.finish(); this.match.emit("skipped"); this.match.outbox.length = 0; this.hud(); this.cfg.onEnd?.(this.match, this); }
  resize() { const v = this.$(".txg-view"); if (!v || !this.renderer) return; const w = Math.max(320, v.clientWidth), h = Math.max(200, v.clientHeight); this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.fov += 1e-3; }
  dispose() { this.dead = true; cancelAnimationFrame(this.raf); this.offs?.forEach((f) => f()); this.ro?.disconnect(); this.sound?.stop(); this.models?.forEach((m) => m.dispose()); this.ref?.dispose(); this.scene?.traverse((o) => { o.geometry?.dispose?.(); [].concat(o.material || []).forEach((m) => { m.map?.dispose?.(); m.dispose?.(); }); }); this.renderer?.dispose(); this.renderer?.forceContextLoss?.(); this.root.innerHTML = ""; }
}
// the numbered counters that mark players in the tactical camera
function numberTag(k, n) { const c = document.createElement("canvas"); c.width = c.height = 96; const g = c.getContext("2d"), light = parseInt(k.shirt.slice(1, 3), 16) * 0.3 + parseInt(k.shirt.slice(3, 5), 16) * 0.59 + parseInt(k.shirt.slice(5, 7), 16) * 0.11 > 150; g.beginPath(); g.arc(48, 48, 43, 0, 7); g.fillStyle = k.shirt; g.fill(); g.lineWidth = 6; g.strokeStyle = light ? "#0f172a" : "#ffffff"; g.stroke(); g.fillStyle = light ? "#0f172a" : "#ffffff"; g.font = "800 48px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(n, 48, 51); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 2.9), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, toneMapped: false, fog: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = 5; m.visible = false; return m; }
const frame = () => new Promise((r) => setTimeout(r, 0));
const pois = (l) => { const o = []; let p = Math.exp(-l); for (let k = 0; k < 9; k++) { o.push(p); p *= l / (k + 1); } return o; };
/** chance of home win / draw / away win from here. pre: the model's own pre-match percentages, so the bar starts exactly there and fades to the live score */
export function liveOdds(lam, score, played, pre) { const run = (sc, t) => { const h = pois(Math.max(1e-4, lam[0] * (1 - t))), a = pois(Math.max(1e-4, lam[1] * (1 - t))), r = [0, 0, 0]; for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { const d = sc[0] + i - sc[1] - j; r[d > 0 ? 0 : d < 0 ? 2 : 1] += h[i] * a[j]; } return r; }; let r = run(score, played); if (pre) { const z = run([0, 0], 0); r = r.map((x, i) => x * (pre[i] / z[i]) ** (1 - played)); } const s = r[0] + r[1] + r[2]; return r.map((x) => x / s); }
function hudHtml(c) {
  const S = { "Your XI": "YOU", "Man City": "MCI", "Man United": "MUN", "Aston Villa": "AVL", "Crystal Palace": "CRY", "Nott'm Forest": "NFO", "Real Madrid": "RMA", "Real Betis": "BET", "Real Sociedad": "RSO", "AC Milan": "MIL", "Bayer Leverkusen": "B04", "Borussia Dortmund": "BVB", "Bayern München": "FCB", "Union Berlin": "FCU" }, ab = (n) => esc(S[n] || n.replace(/^(FC|RC|SC|SV|CA|VfB|TSG|RB|1\. FC|1\. FSV)\s/, "").slice(0, 3).toUpperCase());
  return `<div class="txg-view"><div class="txg-load"><b>${esc(c.clubs[0])} v ${esc(c.clubs[1])}</b><p>Starting</p></div><div class="txg-wipe"></div>
  <div class="txg-top"><div class="txg-score"><span>${ab(c.clubs[0])}</span><b class="txg-s0">0</b><i>-</i><b class="txg-s1">0</b><span>${ab(c.clubs[1])}</span><em class="txg-min">1'</em></div><div class="txg-odds" title="Live chance of a home win, draw and away win"><u class="h"></u><u class="d"></u><u class="a"></u></div></div>
  <div class="txg-feed" aria-live="polite"></div><div class="txg-flash"></div><div class="txg-replay" hidden>REPLAY <small>press any key to skip</small></div>
  <div class="txg-bl"><div class="txg-card"></div><div class="txg-bar"><div class="txg-sta"></div></div></div><canvas class="txg-radar" width="300" height="204"></canvas>
  ${c.side != null ? '<div class="txg-help"><b>WASD</b> move <b>Shift</b> sprint <b>J</b> pass / switch <b>I</b> through ball <b>L</b> cross <b>K</b> hold to shoot / slide</div>' : ""}</div>
  <div class="txg-ctl" inert><div>${[["tv", "TV"], ["close", "Pitchside"], ["player", "Player"], ["top", "Tactical"], ["free", "Free"]].map(([k, n]) => `<button data-cam="${k}">${n}</button>`).join("")}</div><div>${[1, 2, 4].map((s) => `<button data-spd="${s}" class="${s === 1 ? "on" : ""}">${s}x</button>`).join("")}</div><div><button class="txg-pause">Pause</button><button class="txg-skip">Skip to result</button><button class="txg-mute">Sound on</button><button class="txg-full">Full screen</button><button class="txg-exit">Leave match</button></div></div>`;
}
