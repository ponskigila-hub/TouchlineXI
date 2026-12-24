// Match engine: 22 agents and a ball, no graphics. The renderer, the instant result and the tests all run this file.
// Units are metres and seconds. x runs goal to goal (+-52.5), z across the pitch (+-34), y is up.
export const L = 52.5, W = 34, GW = 3.66, GH = 2.44, GD = 2.0, POST = 0.06, BR = 0.11, DT = 1 / 30;
const GRAV = 9.81, DRAG = 0.0125, ROLL = 1.5, BODY = 0.31;
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x), lerp = (a, b, t) => a + (b - a) * t, hyp = (a, b, c = 0) => Math.sqrt(a * a + b * b + c * c); // Math.hypot is several times slower
const sig = (x) => 1 / (1 + Math.exp(-x));
const angDiff = (a, b) => { let d = (a - b) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };
function rng(seed) { let a = seed >>> 0; const f = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f.n = () => Math.sqrt(-2 * Math.log(1 - f())) * Math.cos(2 * Math.PI * f()); return f; }

// chance that a shot from here becomes a goal; coefficients fitted on the engine's own shots by tools/fit_xg.mjs
export const XG = { b0: 4.63, lnD: -2.2, a: 0.03, head: -0.9, press: -0.42, lane: 0 };
export function shotGeometry(u, w) { const dx = Math.max(L - u, 0.3), d = hyp(dx, w), a = Math.atan2(GW * 2 * dx, dx * dx + w * w - GW * GW); return { d, ang: a < 0 ? a + Math.PI : a }; }
export function xgOf(u, w, head = 0, press = 0, lane = 0) { const { d, ang } = shotGeometry(u, w); return clamp(sig(XG.b0 + XG.lnD * Math.log(d) + XG.a * ang + XG.head * head + XG.press * press + XG.lane * lane), 0.005, 0.95); }
// how dangerous it is to have the ball at (u,w) in the attacking frame
export const threat = (u, w) => { const d = hyp(L - u, w * 0.85); return 0.008 + 0.014 * ((u + L) / (2 * L)) + 0.3 * Math.exp(-d / 12) * (0.5 + 0.5 * Math.exp(-Math.abs(w) / 13)); };

// ground pass: speed needed to arrive d metres away at vEnd, and the time it takes
const groundV0 = (d, vEnd) => { const c = ROLL / DRAG; return Math.sqrt((vEnd * vEnd + c) * Math.exp(2 * DRAG * d) - c); };
const groundV = (v0, x) => { const c = ROLL / DRAG, s = (v0 * v0 + c) * Math.exp(-2 * DRAG * x) - c; return s > 0 ? Math.sqrt(s) : 0; };
function groundTime(v0, d) { let t = 0; const n = 6; for (let i = 0; i < n; i++) { const v = groundV(v0, ((i + 0.5) * d) / n); if (v < 0.4) return 9; t += d / n / v; } return t; }

const PHYS = new Set(["pac", "acc", "agi", "bal", "str", "jmp", "sta", "agg"]); // playing out of position costs skill and reading of the game, not legs
const FIT = { GK: { GK: 1, DEF: 0.22, MID: 0.2, FWD: 0.18 }, DEF: { GK: 0.18, DEF: 1, MID: 0.86, FWD: 0.66 }, MID: { GK: 0.16, DEF: 0.84, MID: 1, FWD: 0.92 }, FWD: { GK: 0.15, DEF: 0.62, MID: 0.88, FWD: 1 } };

// a class with every field declared up front keeps the hot loop fast
class Player {
  constructor(p, k, team, a, fit, s) {
    this.x = 0.01; this.z = 0.01; this.vx = 0.01; this.vz = 0.01; this.yaw = 0.01; this.px_ = 0.01; this.pz_ = 0.01; this.pyaw = 0.01; this.tx = 0.01; this.tz = 0.01; this.want = 0.01; this.au = 0.01; this.aw = 0.01; this.acc = 0.01; this.turn = 0.01; this.sta = 0.999; this.cool = 0.01; this.stun = 0.01; this.think = 0.01; this.hold = 0.01; this.run = 0.01; this.runW = 0.01; this.drb = 0.01; this.inGoal = 0;
    this.k = k; this.team = team; this.a = a; this.fit = fit; this.gk = s.cat === "GK"; this.tier = clamp((s.px - 20) / 55, 0, 1); this.w0 = ((s.py - 50) / 50) * W; this.cat = s.cat; this.label = s.label; this.vmax = 6.7 + clamp(a.pac - 0.45, 0, 0.55) * 4.9; this.amax = 5.2 + a.acc * 3.4;
    this.foot = p.foot; this.wf = p.wf; this.h = p.h; this.id = p.id; this.name = p.name; this.full = p.full; this.num = p.num; this.ovr = p.ovr; this.src = p.src; this.yellow = 0;
    this.look = null; this.act = null; this.dive = null; this.slide = null; this.setTarget = null; this.hands = false; this.plan = null; this.dx = null; this.dz = null; this.jumpAt = 0; this.lunge = 0;
    this.st = { pass: 0, passOk: 0, shots: 0, sot: 0, goals: 0, assists: 0, xg: 0, tackles: 0, inter: 0, saves: 0, touches: 0, dribbles: 0, lost: 0, key: 0, dist: 0, heat: new Uint16Array(24 * 16), pos: [] };
  }
}

export class Match {
  /** cfg: {home, away, seed, minutes (real minutes of open play)}; team: {name, players:[{...attributes, slot:{px,py,cat,label}}], style, edge} */
  constructor(cfg) {
    this.r = rng(cfg.seed ?? 1); this.playTime = (cfg.minutes || 6) * 60; this.t = 0; this.live = 0; this.half = 1; this.phase = "dead"; this.score = [0, 0]; this.events = []; this.outbox = []; this.shots = []; this.control = null;
    this.ball = { x: 0, y: BR, z: 0, vx: 0, vy: 0, vz: 0, spin: 0, owner: null, last: null, prevTouch: null, inNet: 0, path: [] };
    this.teams = [cfg.home, cfg.away].map((t, i) => this.makeTeam(t, i)); this.all = [...this.teams[0].players, ...this.teams[1].players];
    this.restart({ type: "kickoff", team: 0, x: 0, z: 0 }, true);
  }
  makeTeam(t, i) {
    const T = { i, name: t.name, side: i ? -1 : 1, style: { press: 0.5, line: 0.5, width: 0.5, direct: 0.5, tempo: 0.5, ...t.style }, edge: t.edge || 0, // how well this side turns play into goals, set from the statistical model by tune.js
       poss: 0, lineU: -30, stats: { shots: 0, sot: 0, xg: 0, pass: 0, passOk: 0, tackles: 0, inter: 0, corners: 0, fouls: 0, saves: 0, yellow: 0, off: 0, dist: 0 } };
    T.players = t.players.map((p, k) => {
      const s = p.slot, fit = (FIT[p.cat || s.cat] || FIT.MID)[s.cat], a = {};
      for (const [key, v] of Object.entries(p.a)) a[key] = clamp((v * (PHYS.has(key) ? 1 : lerp(0.72, 1, fit))) / 100, 0.05, 1.05);
      a.fit = fit; const u = (s.px - 50) * 0.8, w = ((s.py - 50) / 50) * W;
      return new Player(p, k, i, a, fit, s);
    });
    return T;
  }
  get minute() { const per = this.playTime / 2, m = (this.live - (this.half - 1) * per) / per * 45; return Math.min(Math.floor((this.half - 1) * 45 + m) + 1, this.half * 45); }
  emit(type, d = {}) { const e = { type, t: this.t, min: this.minute, ...d }; this.events.push(e); this.outbox.push(e); return e; }
  U(team, x) { return x * team.side; }
  opp(team) { return this.teams[1 - team.i]; }

  // ------------------------------------------------------------ main step
  step() {
    const b = this.ball; this.t += DT; for (const p of this.all) { p.px_ = p.x; p.pz_ = p.z; p.pyaw = p.yaw; } b.px = b.x; b.py = b.y; b.pz = b.z;
    if (this.phase === "over") { for (const p of this.all) this.steer(p, p.x, p.z, 0); return; }
    if (this.phase === "dead") this.stepDead();
    else { this.live += DT; if (b.owner) this.teams[b.owner.team].poss += DT; }
    this.predict(); this.shape();
    for (const T of this.teams) this.teamBrain(T);
    if (b.owner && this.phase === "live") this.ownerBrain(b.owner);
    for (const p of this.all) this.integrate(p);
    this.collide();
    for (let i = 0; i < 4; i++) this.ballStep(DT / 4);
    if (this.phase === "live") { this.contests(); this.bounds(); }
    if (this.phase === "live" && this.live >= (this.playTime / 2) * this.half && !this.danger()) this.endHalf();
    if ((this.tick = (this.tick || 0) + 1) % 6 === 0 && this.phase === "live") for (const p of this.all) { const T = this.teams[p.team], u = this.U(T, p.x), w = p.z * T.side; p.st.heat[clamp(((u + L) / (2 * L) * 24) | 0, 0, 23) * 16 + clamp(((w + W) / (2 * W) * 16) | 0, 0, 15)]++; }
  }
  danger() { const b = this.ball; return this.live < (this.playTime / 2) * this.half + 6 && (b.shot || Math.abs(b.x) > 34); }
  endHalf() {
    if (this.half === 1) { this.half = 2; this.emit("half"); for (const T of this.teams) T.side *= -1; for (const p of this.all) p.sta = Math.min(1, p.sta + 0.12); this.live = this.playTime / 2; this.restart({ type: "kickoff", team: 1, x: 0, z: 0 }, true); }
    else { this.phase = "over"; this.ball.owner = null; this.emit("full"); }
  }

  // ------------------------------------------------------------ prediction shared by everybody
  predict() {
    const b = this.ball, P = b.path; let { x, y, z, vx, vy, vz } = b; const h = 0.1;
    for (let i = 0; i < 30; i++) { P[i] = P[i] || {}; P[i].x = x; P[i].y = y; P[i].z = z; const s = hyp(vx, vy, vz), k = 1 - DRAG * s * h; vx *= k; vz *= k; vy *= k; if (y > BR + 0.02 || vy > 0.5) { vy -= GRAV * h; y += vy * h; if (y < BR) { y = BR; vy = -vy * 0.55; vx *= 0.88; vz *= 0.88; if (vy < 0.8) vy = 0; } } else { const v = hyp(vx, vz), n = Math.max(0, v - ROLL * h); if (v > 0) { vx *= n / v; vz *= n / v; } } x += vx * h; z += vz * h; }
  }
  reach(p, maxY = 1.0) { // earliest moment this player can meet the free ball
    const P = this.ball.path, v = p.vmax * 0.92;
    for (let i = 0; i < 30; i++) { const q = P[i]; if (q.y > maxY || Math.abs(q.x) > L + 1 || Math.abs(q.z) > W + 1) continue; const d = hyp(q.x - p.x, q.z - p.z), t = Math.max(0, d - 0.55) / v + (p.stun > 0 ? p.stun : 0.12); if (t <= i * 0.1 + 0.05) return { t: i * 0.1, x: q.x, z: q.z, y: q.y }; }
    const q = P[29]; return { t: 3 + hyp(q.x - p.x, q.z - p.z) / v, x: clamp(q.x, -L, L), z: clamp(q.z, -W, W), y: q.y };
  }

  // ------------------------------------------------------------ team shape
  shape() {
    const b = this.ball, inPoss = b.owner ? b.owner.team : b.last ? b.last.team : 0;
    for (const T of this.teams) {
      const ub = clamp(this.U(T, b.x), -L, L), wb = b.z * T.side, has = inPoss === T.i, S = T.style, O = this.opp(T);
      const us = O.players.filter((p) => !p.gk).map((p) => this.U(T, p.x)).sort((a, c) => c - a); // opponents nearest their own goal, in this team's frame
      T.offside = Math.max(us[0], ub, 0); T.has = has;
      T.hasK = (T.hasK ?? 0.5) + ((has ? 1 : 0) - (T.hasK ?? 0.5)) * 0.035; // transitions take a moment, as in real teams
      const k = T.hasK, push = (S.line - 0.5) * 12, line = lerp(clamp(ub * 0.62 - 15 + push, -39, -4 + push), clamp(ub * 0.62 - 11 + push, -30, 10 + push), k), depth = lerp(27, 43, k), wide = lerp(0.6 + S.width * 0.08, 0.84 + S.width * 0.2, k);
      T.lineU += clamp(line - T.lineU, -0.25, 0.25);
      for (const p of T.players) {
        if (p.gk) continue; let u = T.lineU + p.tier * depth, w = p.w0 * wide + wb * lerp(0.36, 0.1, k);
        if (p.cat === "DEF" && Math.abs(p.w0) > 18 && has) u += 11 * S.width * clamp((ub + 20) / 40, 0, 1) * p.a.sta; // full backs join in
        if (has) u = Math.min(u, Math.max(T.offside - 0.8, ub));
        p.au = clamp(u, -L + 4, L - 5); p.aw = clamp(w, -W + 1.5, W - 1.5);
      }
    }
  }
  teamBrain(T) {
    const b = this.ball, O = this.opp(T), own = b.owner, mine = own && own.team === T.i, live = this.phase === "live", me = this.control && this.control.team === T.i ? this.control.player : null, S = T.style;
    let order = [];
    if (live && !own) { order = T.players.filter((p) => !p.gk || Math.abs(b.x + T.side * L) < 20).map((p) => ({ p, r: this.reach(p, p.gk ? 2.4 : 2.0) })).sort((a, c) => a.r.t - c.r.t); if (b.target && b.target.team === T.i && b.kickAge < 2.5) { const q = order.find((o) => o.p === b.target); if (q) { order = [q, ...order.filter((o) => o !== q)]; } } }
    else if (live && !mine) order = T.players.filter((p) => !p.gk).map((p) => ({ p, d: hyp(p.x - b.x, p.z - b.z) + (this.U(T, p.x) > this.U(T, b.x) + 1 ? 5 : 0) })).sort((a, c) => a.d - c.d);
    // marking: greedy, most dangerous attackers first
    const marks = new Map();
    if (live && !mine && !T.has) { const atk = O.players.filter((p) => !p.gk && p !== own).sort((a, c) => threat(this.U(O, c.x), c.z) - threat(this.U(O, a.x), a.z)), free = new Set(T.players.filter((p) => !p.gk && p !== order[0]?.p)); for (const q of atk.slice(0, 7)) { let best = null, bd = 13; for (const p of free) { const d = hyp(p.au * T.side - q.x, p.aw * T.side - q.z) * 0.7 + hyp(p.x - q.x, p.z - q.z) * 0.3; if (d < bd) { bd = d; best = p; } } if (best) { marks.set(best, q); free.delete(best); } } }
    const ub = this.U(T, b.x);
    for (const p of T.players) {
      if (p === own) continue; if (p.setTarget) { this.steer(p, p.setTarget.x, p.setTarget.z, p.setTarget.v ?? 0.6, p.setTarget.look); continue; }
      if (p === me && live) { this.userMove(p); continue; }
      if (p.gk) { this.keeper(T, p, order); continue; }
      let x = p.au * T.side, z = p.aw * T.side, v = 0.42;
      if (live && !own && order[0]) {
        const o = order.findIndex((q) => q.p === p);
        if (o === 0 || (o === 1 && order[1].r.t < order[0].r.t + 0.5 && b.target !== order[0].p)) { const r = order[o].r; if (b.y > 1.2 && this.t > (p.jumpAt || 0)) for (const i of [2, 3]) { const q = b.path[i]; if (q.y > 1.5 && q.y < 2.5 && hyp(q.x - p.x - p.vx * i * 0.1, q.z - p.z - p.vz * i * 0.1) < 1) { p.jumpAt = this.t + 1.6; this.outbox.push({ type: "act", p, kind: "jump", c: i * 0.1 }); break; } } this.steer(p, r.x, r.z, 1, b); continue; }
      }
      if (live && own && !mine) {
        const i = order.findIndex((q) => q.p === p), d = order[i]?.d ?? 99, zone = 11 + S.press * 16 + (ub < -10 ? 8 : 0);
        if (i === 0 && d < zone + 14) { // press: arrive goal-side of the ball
          const gx = -L * T.side - b.x, gz = -b.z, g = hyp(gx, gz) || 1, off = d > 3 ? 1.0 : 0.25, lead = Math.min(0.45, d / 9);
          this.steer(p, b.x + own.vx * lead + (gx / g) * off, b.z + own.vz * lead + (gz / g) * off, d > 3.2 || hyp(own.vx, own.vz) > 4 ? 1 : 0.55, b); continue;
        }
        if (i === 1 && d < zone && ub < 22) { const gx = -L * T.side - b.x, gz = -b.z, g = hyp(gx, gz) || 1; this.steer(p, b.x + (gx / g) * 4.5, b.z + (gz / g) * 4.5, 0.85, b); continue; }
        const q = marks.get(p);
        if (q) { const gx = -L * T.side - q.x, gz = -q.z, g = hyp(gx, gz) || 1, m = clamp(0.16 - this.U(T, q.x) / 50, 0.05, 0.9), sag = 1.3 + Math.min(3.2, hyp(b.x - q.x, b.z - q.z) * 0.085), tx = q.x + (gx / g) * sag + (b.x - q.x) * 0.04, tz = q.z + (gz / g) * sag + (b.z - q.z) * 0.04; x = lerp(x, tx, m); z = lerp(z, tz, m); v = 0.55 + 0.4 * m; }
        if (ub < -5) v = Math.max(v, 0.75);
      }
      if (live && mine) { const r = this.support(T, p, own, x, z); x = r.x; z = r.z; v = r.v; }
      const d = hyp(x - p.x, z - p.z); if (d > 9) v = Math.max(v, 0.72); if (d > 18) v = Math.max(v, 0.9);
      this.steer(p, x, z, v, b);
    }
  }
  support(T, p, own, x, z) {
    const b = this.ball, u = this.U(T, p.x), ub = this.U(T, b.x), side = T.side, near = hyp(p.x - b.x, p.z - b.z);
    p.run = Math.max(0, p.run - DT);
    // runs in behind: forwards and wide men, more often for quick players with the right play style
    if (p.run <= 0 && p.tier > 0.5 && ub > -25 && near < 38 && this.r() < DT * (0.34 + 0.5 * p.a.pos * p.a.pac + 0.2 * T.style.direct)) { p.run = 1.4 + this.r() * 1.6; p.runW = clamp(p.z * side + (this.r() - 0.5) * 10, -26, 26) * 0.72; }
    if (p.run > 0) { const lim = T.offside - 0.4, tu = b.passTo === p ? L - 6 : u > lim - 0.5 ? lim : Math.min(lim + 6, L - 7); return { x: tu * side, z: p.runW * side, v: 1 }; }
    // penalty box: attack near post, far post and the penalty spot when the ball is wide
    if (ub > 26 && Math.abs(b.z) > 13 && p.tier > 0.55) { const slots = [[L - 6, -Math.sign(b.z * side) * -2.5], [L - 7, Math.sign(b.z * side) * -4.5], [L - 12, 0], [L - 17, Math.sign(b.z * side) * -6]], s = slots[p.k % 4]; return { x: Math.min(s[0], Math.max(T.offside, ub) - 0.3) * side, z: s[1] * side, v: 0.9 }; }
    // otherwise find a passing lane near the anchor
    if (near < 26) {
      let best = -9, bx = x, bz = z; const O = this.opp(T);
      for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.283 + p.k, rr = i ? 4.5 : 0, cx = clamp(x + Math.cos(a) * rr, -L + 2, L - 2), cz = clamp(z + Math.sin(a) * rr, -W + 1, W - 1); let open = 9; for (const q of O.players) { const d = segDist(q.x, q.z, b.x, b.z, cx, cz); if (d < open) open = d; } const s = Math.min(open, 5) * 0.5 - hyp(cx - x, cz - z) * 0.1 - Math.abs(hyp(cx - b.x, cz - b.z) - 13) * 0.05; if (s > best) { best = s; bx = cx; bz = cz; } }
      x = bx; z = bz;
    }
    return { x, z, v: ub > 15 ? 0.7 : 0.55 };
  }

  // ------------------------------------------------------------ goalkeeper
  keeper(T, p, order) {
    const b = this.ball, gx = -L * T.side, live = this.phase === "live";
    if (p.dive) return;
    if (live && b.shot && b.shot.team !== T.i && !b.shot.done) {
      const s = b.shot; s.react = s.react ?? 0.36 - 0.19 * p.a.gkRef + (s.set === "Penalty" ? 0.17 + this.r() * 0.2 : 0); if (this.t - s.t0 < s.react) { this.steer(p, p.x, p.z, 0, b); return; }
      const dir = Math.sign(gx), tHit = b.vx * dir > 1 ? (p.x + 0.25 * -dir - b.x) / b.vx : 9; // when the ball passes the keeper
      if (tHit > 0 && tHit < 1.3) {
        const k = 1 - DRAG * hyp(b.vx, b.vz) * tHit * 0.5, zHit = b.z + b.vz * k * tHit + 0.5 * b.spin * b.vx * tHit * tHit, yHit = Math.max(BR, b.y + b.vy * tHit - 0.5 * GRAV * tHit * tHit), dz = zHit - p.z, need = Math.abs(dz) - 0.35;
        const err = (this.r() - 0.5) * 0.5 * (1.1 - p.a.gkPos); s.err = s.err ?? err;
        if (Math.abs(zHit) < GW + 0.3 && yHit < GH + 0.25) { const go = need / (3.4 + 1.6 * p.a.gkDiv) + 0.08; if (need < 0.15) { this.steer(p, p.x, zHit, 1, b); if (tHit < 0.35) p.dive = { side: Math.sign(dz) || 1, t: 0, dz: dz + s.err, h: yHit, flat: true, T: 0.2 }; return; } if (tHit <= go + 0.06) { p.dive = { side: Math.sign(dz) * 1, t: 0, dz: clamp(dz + s.err, -3.1, 3.1), h: clamp(yHit, 0.1, 2.5), T: clamp(tHit, 0.18, 0.62) }; this.emit("dive", { p }); return; } this.steer(p, p.x, p.z + Math.sign(dz) * 1.2, 0.8, b); return; }
      }
    }
    // claim loose balls and through balls inside the box
    if (live && !b.owner && !b.shot && order[0] && Math.abs(gx - b.x) < 24) { const me = order.find((o) => o.p === p), riv = this.reachTeam(1 - T.i); if (me && Math.abs(me.r.x - gx) < 15.5 && Math.abs(me.r.z) < 19 && me.r.t < riv - 0.12 + 0.25 * (p.a.gkPos - 0.7) && (me.r.t < (order.find((o) => o.p !== p)?.r.t ?? 9) + 0.1 || me.r.y > 1.2)) { this.steer(p, me.r.x, me.r.z, 1, b); return; } }
    // position on the line between ball and goal, narrowing the angle as the ball gets closer
    const d = hyp(b.x - gx, b.z), out = clamp(1.0 + (d < 28 ? (28 - d) * 0.16 : (d - 28) * 0.13), 0.9, d < 28 ? 4.6 : 11), one = live && b.owner && b.owner.team !== T.i && d < 17 && this.pressure(b.owner, 3.5) < 0.12 ? 1 : 0;
    const o = Math.min(out + one * 3.2, d - 2.2), x = gx + ((b.x - gx) / d) * Math.max(o, 0.6), z = clamp((b.z / d) * Math.max(o, 0.6) * 1.08, -4.6, 4.6); this.steer(p, x, z, one ? 1 : d < 30 ? 0.7 : 0.35, b);
  }
  reachTeam(i) { let m = 9; for (const p of this.teams[i].players) if (!p.gk) m = Math.min(m, this.reach(p, 1.2).t); return m; }

  // ------------------------------------------------------------ the player on the ball
  laneCount(p, T) { let n = 0; for (const q of this.opp(T).players) if (!q.gk && (q.x - p.x) * T.side > 0 && segDist(q.x, q.z, p.x, p.z, L * T.side, clamp(p.z, -2.5, 2.5)) < 1.4) n++; return Math.min(n, 3); }
  pressure(p, R = 4) { let s = 0; for (const q of this.teams[1 - p.team].players) { const d = hyp(q.x - p.x, q.z - p.z); if (d < R) s += (1 - d / R) ** 1.3 * (q.stun > 0 ? 0.3 : 1); } return Math.min(1, s); }
  footFor(p, dir) { const rel = angDiff(dir, p.yaw), wantLeft = rel > 0 ? 1 : 0, strong = p.foot === "L" ? "L" : "R"; const natural = Math.abs(rel) < 0.35 ? strong : wantLeft ? "R" : "L"; const weak = natural !== strong, wf = (p.wf || 3) / 5; return weak && wf < 0.75 && Math.abs(rel) < 1.1 ? { foot: strong, pen: 0.12 } : { foot: natural, pen: weak ? (1 - wf) * 0.75 : 0 }; }
  ownerBrain(p) {
    const T = this.teams[p.team], b = this.ball, S = T.style, u = this.U(T, p.x), w = p.z * T.side; p.hold = (p.hold || 0) + DT;
    if (p.act) { this.steer(p, p.x + p.vx * 0.3, p.z + p.vz * 0.3, 0.5, p.act.look); return; }
    if (this.control && this.control.player === p) { this.userMove(p); return; }
    if (p.gk) { this.steer(p, clamp(p.x + T.side * 2, -L + 1.5, L - 1.5), p.z, p.hold < 0.8 ? 0.3 : 0, { x: 0, z: p.z }); if (p.hold > 1.1) this.choosePass(p, T, true); return; }
    p.think -= DT; const press = this.pressure(p);
    if (p.think <= 0) {
      p.think = 0.16 + 0.16 * (1 - p.a.rea) + (1 - S.tempo) * 0.08; const o = this.options(p, T, press); p.plan = o; const minHold = 0.22 + 0.25 * (1 - p.a.ctl);
      if (p.hold > minHold) {
        if (o.shot > o.pass.v && o.shot > o.drib.v) { this.shoot(p, T, press); return; }
        if (o.pass.v > o.drib.v && o.pass.to && (o.pass.ok > 0.4 || u > 0)) { this.pass(p, T, o.pass); return; }
        if (press > 0.45 && u < -18 && o.drib.v < 0 && o.pass.v < 0) { this.clear(p, T); return; }
      }
      p.dx = o.drib.x; p.dz = o.drib.z;
    }
    const x = p.dx ?? L * T.side, z = p.dz ?? p.z; this.steer(p, x, z, press > 0.25 || u > 5 ? 0.95 : 0.6, null);
  }
  options(p, T, press) {
    const O = this.opp(T), u = this.U(T, p.x), w = p.z * T.side, a = p.a, noise = 0.008 * (1.25 - a.vis), S = T.style;
    // --- shot
    const { d, ang } = shotGeometry(u, w); let shot = -9;
    if (d < 30 && u < L - 0.5) { let block = 0; for (const q of O.players) if (!q.gk) { const s = segDist(q.x, q.z, p.x, p.z, L * T.side, clamp(p.z, -2, 2)); if (s < 0.9 && (q.x - p.x) * T.side > 0) block += 0.35; } const f = this.footFor(p, Math.atan2(L * T.side - p.x, -p.z)), skill = d > 18 ? a.lng * 0.75 + a.fin * 0.25 : a.fin; shot = xgOf(u, w, 0, press, this.laneCount(p, T)) * (0.45 + 0.85 * skill) * (1 - Math.min(block, 0.75)) * (1 - f.pen * 0.5) * lerp(1.6, 0.22, clamp((d - 9) / 13, 0, 1)) + (d < 11 && ang > 0.5 ? 0.1 : 0) + (this.r.n() * noise); }
    // --- pass
    const pass = this.bestPass(p, T, press, noise);
    // --- carry the ball
    let drib = { v: -1 }; const base = Math.atan2(p.vz, p.vx), v0 = hyp(p.vx, p.vz);
    for (let i = 0; i < 9; i++) {
      const g = Math.atan2(-p.z * 0.35, L * T.side - p.x), an = g + (i - 4) * 0.62, r = 6.5, cx = p.x + Math.cos(an) * r, cz = p.z + Math.sin(an) * r; if (Math.abs(cx) > L - 0.8 || Math.abs(cz) > W - 0.8) continue;
      let keep = 1; for (const q of O.players) { if (q.gk && u < 25) continue; const sd = segDist(q.x + q.vx * 0.3, q.z + q.vz * 0.3, p.x, p.z, cx, cz), dd = hyp(q.x - p.x, q.z - p.z); if (dd < 11) keep *= 1 - 0.62 * Math.exp(-(sd * sd) / 3.2) * (1.12 - 0.62 * a.dri - 0.18 * a.pac + 0.16 * q.a.tck); }
      const turn = v0 > 3 ? Math.abs(angDiff(an, base)) * 0.0022 : 0, val = keep * threat(this.U(T, cx), cz) * 1.1 - (1 - keep) * (0.012 + threat(-this.U(T, p.x), p.z) * 0.7) - turn + this.r.n() * noise * 0.4 + (S.direct - 0.5) * 0.002;
      if (val > drib.v) drib = { v: val, x: p.x + Math.cos(an) * 9, z: p.z + Math.sin(an) * 9, keep };
    }
    if (p.hold > 3.5) drib.v -= 0.004 * (p.hold - 3.5);
    return { shot, pass, drib };
  }
  passRisk(from, tx, tz, O, v0, d, air) { // probability that nobody cuts the ball out
    let ok = 1; for (const q of O.players) { let m = 9; for (let i = 1; i <= 5; i++) { const f = i / 5; if (air && f < 0.75) continue; const x = lerp(from.x, tx, f), z = lerp(from.z, tz, f), tb = air ? air * f : groundTime(v0, d * f), tq = Math.max(0, hyp(q.x + q.vx * 0.25 - x, q.z + q.vz * 0.25 - z) - 0.75) / (q.vmax * 0.8) + 0.2; m = Math.min(m, tq - tb); } ok *= sig((m + 0.05) * 5.5 + 1.5); } return ok;
  }
  bestPass(p, T, press, noise, gk) {
    const O = this.opp(T), a = p.a, S = T.style, best = { v: -1, to: null }, u = this.U(T, p.x);
    for (const q of T.players) {
      if (q === p || (q.gk && (u > -12 || press < 0.35))) continue; const uq = this.U(T, q.x); if (uq > T.offside + 0.1 && uq > u) continue;
      const lead = [0.35, q.run > 0 || (q.tier > 0.45 && uq > 0) ? 1.25 : 0];
      for (let m = 0; m < 3; m++) { // to feet, into space, lofted
        let tx, tz, air = 0, type = "pass"; const dist0 = hyp(q.x - p.x, q.z - p.z); if (dist0 < 4 || dist0 > 62) continue;
        if (m === 0) { const t = dist0 / 15; tx = q.x + q.vx * t * 0.8; tz = q.z + q.vz * t * 0.8; }
        else if (m === 1) { if (!lead[1]) continue; const s = 7 + q.a.pac * 6; tx = q.x + T.side * s; tz = q.z * 0.9 + q.vz * 0.7; type = "through"; }
        else { if (dist0 < 20) continue; const wide = Math.abs(p.z) > 15 && u > 24 && Math.abs(q.z) < 11 && uq > 34; type = wide ? "cross" : "long"; tx = q.x + q.vx * 0.9; tz = q.z + q.vz * 0.9; if (q.run > 0 && !wide) tx += T.side * 7; }
        if (Math.abs(tx) > L - 1.5 || Math.abs(tz) > W - 1) continue; const d = hyp(tx - p.x, tz - p.z); let v0, tm;
        if (m === 2) { tm = 0.95 + d * 0.026; air = tm; v0 = 0; } else { v0 = groundV0(d, m === 1 ? 4.2 : 6.2); if (v0 > 24) continue; tm = groundTime(v0, d); }
        const own = Math.max(0, hyp(q.x - tx, q.z - tz) - 0.8) / (q.vmax * 0.9), late = sig((tm - own + 0.35) * 5), skill = m === 2 ? (type === "cross" ? a.crs : a.lpa) : a.pas;
        let ok = this.passRisk(p, tx, tz, O, v0, d, air) * late * (1 - (1.02 - skill) * (0.1 + d * 0.011) * (1 + press * 0.8)); if (type === "cross") ok = (0.12 + 0.26 * a.crs) * (0.7 + 0.5 * q.a.hea) * (1 - 0.3 * press); else if (m === 2) ok *= 0.66;
        const ut = this.U(T, tx), gain = threat(ut, tz) * (type === "cross" ? 1.75 : 1) + (m === 2 ? 0 : 0.0035), open = 1 - 0.35 * this.pressure(q, 3.2), dir = (S.direct - 0.5) * (ut - u) * 0.00022;
        const v = ok * gain * open - (1 - ok) * (0.01 + threat(-ut, tz) * 0.8) + dir + this.r.n() * noise + press * 0.004 - (gk && ut < -30 ? 0.0 : 0);
        if (v > best.v) Object.assign(best, { v, to: q, tx, tz, type, d, v0, ok, air });
      }
    }
    return best;
  }
  choosePass(p, T, force) { const o = this.bestPass(p, T, this.pressure(p), 0.004, true); if (o.to) this.pass(p, T, o); else if (force) this.clear(p, T); }
  clear(p, T) { this.pass(p, T, { to: null, tx: p.x + T.side * 38, tz: clamp(p.z * 1.4 + (this.r() - 0.5) * 16, -30, 30), type: "clear", d: 40, air: 1.8 }); }
  startAct(p, kind, tContact, look, fn, foot) { p.act = { kind, t: 0, c: tContact, look, fn, foot, done: false }; this.outbox.push({ type: "act", p, kind, c: tContact, foot }); }

  pass(p, T, o) {
    const b = this.ball, dir = Math.atan2(o.tz - p.z, o.tx - p.x), f = this.footFor(p, dir);
    b.passTo = o.to; const hand = p.gk && p.hands && o.d > 6;
    this.startAct(p, hand ? (o.air ? "punt" : "throw") : o.air ? "long" : "pass", o.air ? 0.22 : 0.15, { x: o.tx, z: o.tz }, () => {
      const a = p.a, press = this.pressure(p), sk = o.type === "cross" ? a.crs : o.air ? a.lpa : a.pas, err = (0.012 + 0.075 * (1.02 - sk)) * (1 + press * 0.9 + f.pen * 1.6) * (1 - 0.2 * T.edge); let tx = o.tx, tz = o.tz;
      if (o.to) { const t = o.air || groundTime(o.v0, o.d); if (o.type === "pass") { tx = o.to.x + o.to.vx * t * 0.8; tz = o.to.z + o.to.vz * t * 0.8; } }
      const dx = tx - b.x, dz = tz - b.z, d = Math.max(hyp(dx, dz), 1), an = Math.atan2(dz, dx) + this.r.n() * err, pw = 1 + this.r.n() * err * 0.9;
      if (o.air) { const vh = (d / o.air) * (1 + 0.0065 * d) * pw; b.vx = Math.cos(an) * vh; b.vz = Math.sin(an) * vh; b.vy = 0.5 * GRAV * o.air * (o.type === "cross" ? 1.12 : 1.02); b.spin = o.type === "cross" ? Math.sign(dz * dx || 1) * 0.012 * a.crv : 0; }
      else { const v = Math.min(groundV0(d, o.type === "through" ? 4.2 : 6.4), 25) * pw; b.vx = Math.cos(an) * v; b.vz = Math.sin(an) * v; b.vy = 0.15 + v * 0.012; b.spin = 0; }
      this.release(p, o.type === "clear" ? null : o.to); if (o.type !== "clear") { p.st.pass++; T.stats.pass++; b.passFrom = p; b.passInfo = { x: p.x, z: p.z, type: o.type, ok: o.ok, d: o.d, press }; if (this.log) this.log.push(b.passInfo); }
      this.markOffside(T, p); this.outbox.push({ type: "kick", p, kind: o.type, v: hyp(b.vx, b.vz) });
    }, f.foot);
  }
  release(p, target) { const b = this.ball; if (b.owner) { b.owner.hold = 0; b.owner.hands = false; } b.owner = null; b.last = p; b.target = target; b.kickAge = 0; b.shot = null; p.cool = 0.35; p.hold = 0; p.think = 0.1; }
  markOffside(T, p) { const line = Math.max(T.offside, 0) + 0.25; this.off = this.phase === "live" && !this.noOffside ? new Set(T.players.filter((q) => q !== p && this.U(T, q.x) > line)) : null; this.noOffside = false; }

  shoot(p, T, press, power) {
    const b = this.ball, a = p.a, u = this.U(T, p.x), w = p.z * T.side, { d } = shotGeometry(u, w), xg = xgOf(u, w, 0, press, this.laneCount(p, T)), gx = L * T.side, K = this.opp(T).players.find((q) => q.gk);
    const f = this.footFor(p, Math.atan2(-p.z, gx - p.x)), far = Math.sign(-(K ? K.z : 0) || (this.r() - 0.5)), corner = this.r() < 0.72 ? far : -far;
    const tz = corner * GW * (0.62 + 0.24 * this.r()), low = this.r() < 0.62, ty = low ? 0.25 + this.r() * 0.35 : 1.35 + this.r() * 0.75;
    this.startAct(p, "shot", 0.23, { x: gx, z: tz }, () => this.strike(p, T, { tz, ty, xg, press: this.pressure(p), pen: f.pen, d, power: power ?? 0.62 + 0.38 * this.r() }), f.foot);
  }
  strike(p, T, s) {
    const b = this.ball, a = p.a, gx = L * T.side, skill = s.head ? a.hea : s.d > 18 ? a.lng * 0.65 + a.fin * 0.35 : a.fin, fin = clamp(skill * 0.9 + a.com * 0.1, 0.2, 1.1);
    const dx = gx - b.x, dz = s.tz - b.z, d = hyp(dx, dz), v = s.head ? 11 + 6 * a.hea + 3 * a.str : (18.5 + 13 * a.shp * s.power) * (s.d < 9 ? 0.86 : 1), sg = (0.056 + 0.158 * (1.12 - fin)) * (1 + 0.65 * s.press + 0.9 * s.pen) * (s.head ? 1.3 : lerp(0.74, 1.42, clamp((s.d - 8) / 16, 0, 1))) * (s.fk ? 0.8 : 1) * Math.exp(-0.3 * T.edge);
    const an = Math.atan2(dz, dx) + this.r.n() * sg, tt = d / v, vy = (s.ty - b.y) / tt + 0.5 * GRAV * tt * (1 + 0.004 * d) + this.r.n() * sg * v * 0.72, spin = s.head ? 0 : (this.r() < a.crv * 0.6 ? 1 : 0) * Math.sign(s.tz || 1) * T.side * 0.016 * a.crv;
    b.vx = Math.cos(an) * v; b.vz = Math.sin(an) * v; b.vy = vy; if (spin) { b.spin = spin; b.vz -= 0.5 * spin * b.vx * tt; } else b.spin = 0;
    this.release(p, null); const e = { t0: this.t, team: T.i, p, xg: s.xg, u: this.U(T, p.x), w: p.z * T.side, min: this.minute, res: "off", head: !!s.head, press: s.press, lane: this.laneCount(p, T), set: s.set || null, half: this.half };
    b.shot = e; this.shots.push(e); p.st.shots++; p.st.xg += s.xg; T.stats.shots++; T.stats.xg += s.xg; if (b.passFrom && b.passFrom.team === T.i && b.passFrom !== p && b.recvAge < 6) { e.assist = b.passFrom; b.passFrom.st.key++; }
    this.emit("shot", { p, team: T.i, xg: s.xg, d: s.d, shot: e }); this.outbox.push({ type: "kick", p, kind: "shot", v });
  }

  // ------------------------------------------------------------ human control
  userMove(p) {
    const c = this.control, T = this.teams[p.team], m = hyp(c.x, c.z), own = this.ball.owner === p, sp = c.sprint ? 1 : 0.66; if (p.act) return;
    if (own) { p.hold += 0; const press = this.pressure(p);
      if (c.shoot != null) { const pw = c.shoot; c.shoot = null; this.shoot(p, T, press, clamp(0.35 + pw * 0.65, 0.35, 1)); return; }
      const kind = c.pass || c.through || c.lob; if (kind) { const mode = c.pass ? "pass" : c.through ? "through" : "long"; c.pass = c.through = c.lob = false; const dir = m > 0.2 ? Math.atan2(c.z, c.x) : p.yaw; let best = null, bs = -9; for (const q of T.players) { if (q === p) continue; const d = hyp(q.x - p.x, q.z - p.z), da = Math.abs(angDiff(Math.atan2(q.z - p.z, q.x - p.x), dir)); if (d < 3 || d > (mode === "long" ? 60 : 38)) continue; const s = 1.6 - da * 1.7 - Math.abs(d - (mode === "long" ? 28 : 13)) * 0.022; if (s > bs) { bs = s; best = q; } }
        if (best) { const ex = mode === "through" ? 8 : mode === "long" ? 3 : 0, tx = clamp(best.x + best.vx * 0.5 + ex * T.side, -L + 1, L - 1), tz = clamp(best.z + best.vz * 0.5, -W + 1, W - 1), d = hyp(tx - p.x, tz - p.z); this.pass(p, T, { to: best, tx, tz, d, v0: groundV0(d, 5.5), type: mode === "long" ? (this.U(T, p.x) > 24 && Math.abs(p.z) > 14 ? "cross" : "long") : mode, air: mode === "long" ? 0.95 + d * 0.026 : 0 }); if (!best.gk) c.player = best; return; } }
    } else if (c.tackle) { c.tackle = false; p.lunge = 0.35; this.startSlide(p); }
    c.pass = c.through = c.lob = false; if (!own) c.shoot = null;
    if (m > 0.15) this.steer(p, p.x + (c.x / m) * 6, p.z + (c.z / m) * 6, sp * Math.min(1, m), own ? null : hyp(p.vx, p.vz) < 3 ? this.ball : null);
    else if (!own && !this.ball.owner && this.ball.target === p) { const r = this.reach(p, 1.2); this.steer(p, r.x, r.z, 1, this.ball); }
    else this.steer(p, p.x, p.z, 0, own ? null : this.ball);
  }
  switchPlayer() { const c = this.control, b = this.ball; if (!c) return; const T = this.teams[c.team], P = b.path[4] || b; c.player = T.players.filter((p) => !p.gk && p !== c.player).sort((a, d) => hyp(a.x - P.x, a.z - P.z) - hyp(d.x - P.x, d.z - P.z))[0]; }
  startSlide(p) { if (p.stun > 0 || p.act) return; p.slide = { t: 0, vx: Math.cos(p.yaw) * Math.max(5, hyp(p.vx, p.vz)), vz: Math.sin(p.yaw) * Math.max(5, hyp(p.vx, p.vz)) }; p.stun = 1.15; this.outbox.push({ type: "act", p, kind: "slide", c: 0 }); }

  // ------------------------------------------------------------ movement
  steer(p, x, z, v, look) { p.tx = x; p.tz = z; p.want = v; p.look = look === undefined ? null : look; }
  integrate(p) {
    p.cool -= DT; if (p.stun > 0) p.stun -= DT; const b = this.ball, own = b.owner === p, a = p.a;
    if (p.act) { const A = p.act; A.t += DT; if (!A.done && A.t >= A.c) { A.done = true; if (own || A.free) A.fn(); } if (A.t > A.c + 0.28 || (A.done && A.t > A.c + 0.16)) p.act = null; if (!A.done && !own && !A.free) p.act = null; }
    let ax, az; const v = hyp(p.vx, p.vz);
    if (p.dive) { this.moveDive(p); }
    else if (p.slide) { const S = p.slide; S.t += DT; const k = Math.max(0, 1 - S.t / 0.75); p.vx = S.vx * k; p.vz = S.vz * k; if (S.t > 1.1) p.slide = null; }
    else {
      const dx = p.tx - p.x, dz = p.tz - p.z, d = hyp(dx, dz), tired = 0.9 + 0.1 * p.sta, top = p.vmax * tired * (own ? 0.86 + 0.1 * a.dri : 1) * (p.stun > 0 ? 0.35 : 1);
      let want = p.want >= 0.99 ? top : p.want <= 0 ? 0 : lerp(1.3, top, p.want ** 1.25); const am = p.amax * (1 - 0.45 * Math.min(1, v / p.vmax)); if (d < 0.12) want = 0; if (p.want < 0.99 || !own) want = Math.min(want, Math.sqrt(2 * 4.2 * d) + 0.15);
      const wx = d > 1e-3 ? (dx / d) * want : 0, wz = d > 1e-3 ? (dz / d) * want : 0; ax = wx - p.vx; az = wz - p.vz; const al = hyp(ax, az), lim = am * (want < v ? 1.35 : 1) * DT; if (al > lim) { ax *= lim / al; az *= lim / al; } p.vx += ax; p.vz += az;
    }
    p.x += p.vx * DT; p.z += p.vz * DT; const nv = hyp(p.vx, p.vz); p.acc = (nv - v) / DT; p.st.dist += nv * DT;
    p.sta = clamp(p.sta - (nv > 5.5 ? 1 : nv > 3 ? 0.35 : -0.05) * DT * (0.0052 - 0.0034 * a.sta) * (360 / this.playTime), 0.25, 1);
    let face = null; if (p.act && p.act.look) face = p.act.look; else if (p.look && (nv < 4.4 || p.gk)) face = p.look; const mv = Math.atan2(p.vz, p.vx); let ty = p.yaw; if (face) ty = Math.atan2(face.z - p.z, face.x - p.x); else if (nv > 0.5) ty = mv;
    if (p.slide) ty = p.yaw; if (p.dive) ty = p.dive.yaw ?? (p.dive.yaw = Math.atan2(b.z - p.z, b.x - p.x) * 0.3 + (p.x > 0 ? Math.PI : 0) * 0.7 || p.yaw); if (p.dive) ty = p.x > 0 ? Math.PI : 0;
    const rate = (6 + 5 * a.agi) * (own ? 0.9 : 1) * DT, dy = angDiff(ty, p.yaw); p.turn = clamp(dy, -rate, rate); p.yaw += p.turn;
    p.x = clamp(p.x, -L - 4.2, L + 4.2); p.z = clamp(p.z, -W - 3.4, W + 3.4);
    if (own && !p.act?.done) this.carry(p, nv);
  }
  moveDive(p) { const D = p.dive; D.t += DT; const move = D.flat ? Math.abs(D.dz) : Math.max(0, Math.abs(D.dz) - 1.35), k = D.t < D.T ? 1 : Math.max(0, 1 - (D.t - D.T) / 0.35); const sp = Math.min(move / D.T, 4.2 + p.a.gkDiv); p.vz = Math.sign(D.dz) * sp * k; p.vx *= 0.85; if (D.t > (D.flat ? 0.5 : D.T + 1.25)) { p.dive = null; p.stun = 0.1; } }
  carry(p, v) { // close control: the ball is pushed ahead and caught up with, once per stride
    const b = this.ball, T = this.teams[p.team]; if (p.gk && p.hands) { b.x = p.x + Math.cos(p.yaw) * 0.32; b.z = p.z + Math.sin(p.yaw) * 0.32; b.y += (1.12 - b.y) * 0.3; b.vx = p.vx; b.vz = p.vz; b.vy = 0; return; }
    p.drb = (p.drb || 0) + (v / 2.5) * DT; const push = 0.5 + Math.min(v, 9) * (0.05 + 0.055 * (1.1 - p.a.dri)) * (0.5 - 0.5 * Math.cos(p.drb * 6.283)), dir = v > 1 ? Math.atan2(p.vz, p.vx) : p.yaw, yaw = p.yaw + clamp(angDiff(dir, p.yaw), -0.7, 0.7), side = (p.foot === "L" ? -1 : 1) * 0.12;
    const tx = p.x + Math.cos(yaw) * push - Math.sin(yaw) * side, tz = p.z + Math.sin(yaw) * push + Math.cos(yaw) * side, k = 1 - Math.exp(-DT * 14), ox = b.x, oz = b.z; b.x += (tx - b.x) * k + p.vx * DT * (1 - k); b.z += (tz - b.z) * k + p.vz * DT * (1 - k); b.y = Math.max(BR, b.y + (BR - b.y) * 0.35); b.vx = (b.x - ox) / DT; b.vz = (b.z - oz) / DT; b.vy = 0; b.last = p;
  }
  collide() { // bodies never overlap each other, the posts or the nets
    const A = this.all; for (let it = 0; it < 2; it++) {
      for (let i = 0; i < 22; i++) for (let j = i + 1; j < 22; j++) { const p = A[i], q = A[j], dx = q.x - p.x, dz = q.z - p.z, d2 = dx * dx + dz * dz, R = BODY * 2; if (d2 < R * R) { const d = Math.sqrt(d2) || 0.01, nx = dx / d || 1, nz = dz / d, o = (R - d) / 2, wp = clamp(0.5 + (q.a.str - p.a.str) * 0.7, 0.25, 0.75); p.x -= nx * o * 2 * wp; p.z -= nz * o * 2 * wp; q.x += nx * o * 2 * (1 - wp); q.z += nz * o * 2 * (1 - wp); const rv = (q.vx - p.vx) * nx + (q.vz - p.vz) * nz; if (rv < 0) { p.vx += nx * rv * wp; p.vz += nz * rv * wp; q.vx -= nx * rv * (1 - wp); q.vz -= nz * rv * (1 - wp); } } }
      for (const p of A) this.goalFrame(p);
    }
  }
  goalFrame(p) {
    const s = Math.sign(p.x) || 1, X = p.x * s, R = BODY + POST; if (X < L - 1.2) { p.inGoal = 0; return; }
    for (const pz of [-GW, GW]) { const dx = X - L, dz = p.z - pz, d = hyp(dx, dz); if (d < R) { const nx = d > 1e-4 ? dx / d : -1, nz = d > 1e-4 ? dz / d : 0; p.x = (L + nx * R) * s; p.z = pz + nz * R; const vn = p.vx * s * nx + p.vz * nz; if (vn < 0) { p.vx -= vn * nx * s; p.vz -= vn * nz; } } }
    const x2 = p.x * s; if (x2 <= L) { p.inGoal = 0; return; }
    if (!p.inGoal && Math.abs(p.z) < GW - 0.2 && (p.px_ * s <= L + 0.02 || p.inGoal)) p.inGoal = 1;
    if (p.inGoal) { p.z = clamp(p.z, -GW + BODY, GW - BODY); p.x = Math.min(x2, L + GD - BODY - 0.15) * s; }
    else if (x2 < L + GD + BODY && Math.abs(p.z) < GW + BODY) { const toSide = GW + BODY - Math.abs(p.z), toBack = L + GD + BODY - x2; if (toSide < toBack) { p.z = Math.sign(p.z || 1) * (GW + BODY); p.vz = 0; } else { p.x = (L + GD + BODY) * s; p.vx = 0; } }
  }

  // ------------------------------------------------------------ ball physics
  ballStep(h) {
    const b = this.ball; b.kickAge = (b.kickAge ?? 9) + h; b.recvAge = (b.recvAge ?? 9) + h; if (b.owner || b.held) return; const ox = b.x, oy = b.y, oz = b.z;
    const s = hyp(b.vx, b.vy, b.vz), k = 1 - DRAG * s * h; b.vx *= k; b.vy *= k; b.vz *= k; if (b.spin && b.y > BR + 0.05) b.vz += b.spin * b.vx * h * 1; if (b.spin) b.spin *= 1 - 0.25 * h;
    if (b.y > BR + 1e-3 || b.vy > 0) b.vy -= GRAV * h; b.x += b.vx * h; b.y += b.vy * h; b.z += b.vz * h;
    if (b.y <= BR) { b.y = BR; if (b.vy < -0.7) { this.outbox.push({ type: "bounce", v: -b.vy }); b.vy *= -0.56; b.vx *= 0.87; b.vz *= 0.87; b.spin *= 0.4; } else { b.vy = 0; const v = hyp(b.vx, b.vz), n = Math.max(0, v - ROLL * h); if (v > 0) { b.vx *= n / v; b.vz *= n / v; } } }
    // woodwork
    const sd = Math.sign(b.x) || 1, X = b.x * sd, R = POST + BR;
    if (X > L - 0.6 && X < L + 0.6) {
      if (b.y < GH + R) for (const pz of [-GW, GW]) { const dx = X - L, dz = b.z - pz, d = hyp(dx, dz); if (d < R) this.bouncePost(sd, dx / (d || 1), 0, dz / (d || 1), R - d); }
      if (Math.abs(b.z) < GW + POST) { const dx = b.x * sd - L, dy = b.y - GH, d = hyp(dx, dy); if (d < R) this.bouncePost(sd, dx / (d || 1), dy / (d || 1), 0, R - d); }
    }
    // net
    const X2 = b.x * sd, in0 = ox * sd <= L + BR && X2 > L + BR && Math.abs(b.z) < GW && b.y < GH; if (in0) b.inNet = sd;
    if (b.inNet === sd) { const back = L + GD - 0.12 - b.y * 0.32; if (X2 > back) { b.x = back * sd; if (b.vx * sd > 2) this.outbox.push({ type: "net", x: b.x, y: b.y, z: b.z, v: b.vx * sd }); b.vx *= -0.08; b.vz *= 0.35; b.vy *= 0.4; } if (Math.abs(b.z) > GW - 0.12) { b.z = Math.sign(b.z) * (GW - 0.12); b.vz *= -0.1; b.vx *= 0.5; } if (b.y > GH - 0.12) { b.y = GH - 0.12; b.vy *= -0.1; } if (X2 < L - 0.3) b.inNet = 0; }
    else if (X2 > L + 0.02 && X2 < L + GD && Math.abs(b.z) < GW + BR && b.y < GH) { if (Math.abs(oz) >= GW + BR - 0.02 || Math.abs(b.z) > GW - 0.1) { b.z = Math.sign(b.z) * (GW + BR); b.vz *= -0.2; b.vx *= 0.6; } else if (ox * sd >= L + GD) { b.x = (L + GD) * sd; b.vx *= -0.2; } else if (oy >= GH) { b.y = GH + BR; b.vy *= -0.2; } }
    const lx = L + 4.4, lz = W + 3.6; if (Math.abs(b.x) > lx) { b.x = Math.sign(b.x) * lx; b.vx *= -0.3; } if (Math.abs(b.z) > lz) { b.z = Math.sign(b.z) * lz; b.vz *= -0.3; }
    if (this.phase === "live") { if (b.shot && !b.shot.done) this.trySave(); this.touchBodies(ox, oz); }
  }
  bouncePost(sd, nx, ny, nz, pen) { const b = this.ball; b.x += nx * pen * sd; b.y += ny * pen; b.z += nz * pen; const vn = b.vx * sd * nx + b.vy * ny + b.vz * nz; if (vn < 0) { b.vx -= 1.62 * vn * nx * sd; b.vy -= 1.62 * vn * ny; b.vz -= 1.62 * vn * nz; if (-vn > 3) { this.emit("post", { v: -vn }); if (b.shot && !b.shot.done) { b.shot.res = "post"; b.shot.wood = true; } } } }
  trySave() {
    const b = this.ball, s = b.shot, T = this.teams[1 - s.team], p = T.players.find((q) => q.gk); if (!p) return; const dx = Math.abs(b.x - p.x); if (dx > 0.75) return;
    const a = p.a, D = p.dive; let d; // distance from the ball to the keeper's body and outstretched arms
    if (D && !D.flat) { const k = clamp(D.t / Math.max(D.T, 0.1), 0, 1), len = 0.35 + 1.5 * k, hy = lerp(1.0, D.h, k), hz = p.z + Math.sign(D.dz) * len; d = segDist3(b.x - p.x, b.y, b.z, 0, 0.75, p.z, 0, hy, hz); }
    else d = segDist3(b.x - p.x, b.y, b.z, 0, 0.1, p.z, 0, 1.95, p.z) - 0.18 - (Math.abs(b.z - p.z) < 0.9 ? 0.12 : 0);
    const lim = 0.015 + 0.18 * a.gkDiv + 0.09 * a.gkRef - this.teams[s.team].edge * 0.07; if (d > lim) return;
    const v = hyp(b.vx, b.vy, b.vz); s.done = true; s.res = "saved"; this.creditSot(s); p.st.saves++; T.stats.saves++; const hold = this.r() < clamp(1.35 - v / 27 + (a.gkHan - 0.75) * 1.2 - (D && !D.flat ? 0.42 : 0), 0.04, 0.96);
    this.emit("save", { p, shot: s, hold });
    if (hold) { this.take(p, true); p.hands = true; } else { const out = Math.sign(b.z - p.z) || (this.r() < 0.5 ? 1 : -1), sg = -Math.sign(p.x); const wide = this.r() < 0.6; b.vx = wide ? -sg * (2 + this.r() * 3) : sg * (3 + this.r() * 5); b.vz = out * (3.5 + this.r() * 5); b.vy = 1 + this.r() * 3; b.last = p; b.target = null; b.kickAge = 0; p.cool = 0.4; }
  }
  creditSot(s) { if (!s.sot) { s.sot = true; s.p.st.sot++; this.teams[s.team].stats.sot++; } }
  touchBodies() { // first touches, interceptions, blocks
    const b = this.ball, v = hyp(b.vx, b.vy, b.vz); let who = null, bd = 9;
    for (const p of this.all) { if (p.cool > 0 || p.stun > 0.25 || p.dive || (b.last === p && b.kickAge < 0.3)) continue; const d = hyp(b.x - p.x, b.z - p.z), foe = b.last && b.last.team !== p.team, R = b.shot ? (foe && !p.gk ? 0.56 : p.gk && foe ? 0.5 : 0.3) : foe ? 0.3 + 0.2 * p.a.int : 0.62 + 0.28 * p.a.ctl + (p === b.target ? 0.2 : 0); if (d < R && d < bd && b.y < (p.gk ? 2.5 : 1.95 + (p.h ? (p.h - 180) / 100 : 0))) { bd = d; who = p; } }
    if (!who) return; const p = who, foe = b.last && b.last.team !== p.team, T = this.teams[p.team];
    if (this.off && this.off.has(p) && b.last && b.last.team === p.team) { T.stats.off++; this.emit("offside", { p, team: p.team }); this.restart({ type: "free", team: 1 - p.team, x: clamp(p.x, -L + 1, L - 1), z: p.z, off: true }); return; }
    if (b.shot && !b.shot.done) { if (p.gk && foe) return; b.shot.done = true; if (foe) { b.shot.res = "blocked"; this.emit("block", { p, shot: b.shot }); p.st.inter++; } const k = 0.32; b.vx = -b.vx * k + (this.r() - 0.5) * 5; b.vz = b.vz * 0.5 + (this.r() - 0.5) * 6; b.vy = 1 + this.r() * 2.5; b.last = p; p.cool = 0.3; b.target = null; return; }
    if (b.y > 1.25) { this.header(p, T, foe); return; }
    const diff = clamp((v - 7) / 24, 0, 1) + (b.y > 0.6 ? 0.12 : 0) + this.pressure(p, 1.8) * 0.16, ok = p.gk || this.r() < clamp(1.06 - diff * (1.35 - 0.95 * p.a.ctl) - (foe ? 0.1 - 0.12 * p.a.int : 0), 0.15, 0.995);
    if (foe) { p.st.inter++; T.stats.inter++; }
    if (ok) this.take(p); else { b.vx = b.vx * 0.25 + p.vx * 0.5 + (this.r() - 0.5) * 3; b.vz = b.vz * 0.25 + p.vz * 0.5 + (this.r() - 0.5) * 3; b.vy = this.r() * 1.5; b.last = p; b.target = null; p.cool = 0.28; b.kickAge = 0.3; b.passFrom = null; }
  }
  take(p, quiet) {
    const b = this.ball, T = this.teams[p.team]; if (b.passFrom && b.passFrom.team === p.team && b.passFrom !== p) { b.passFrom.st.passOk++; T.stats.passOk++; const i = b.passInfo; if (i) i.done = 1; if (i) (T.links = T.links || []).push([b.passFrom.k, p.k, i.x * T.side, i.z * T.side, p.x * T.side, p.z * T.side]); b.recvAge = 0; } else if (b.last && b.last.team !== p.team) { b.last.st.lost++; b.passFrom = null; }
    b.owner = p; b.last = p; b.target = null; b.passTo = null; b.spin = 0; b.inNet = 0; if (b.shot) b.shot.done = true; b.shot = null; this.off = null; p.hold = 0; p.think = 0.05; p.st.touches++; p.st.pos.push([p.x * T.side, p.z * T.side]); p.run = 0; p.drb = 0;
    if (p.gk && Math.abs(p.x) > L - 16.5 && Math.abs(p.z) < 20 && (quiet || b.y > 0.5 || !b.passFrom)) p.hands = true;
    if (this.control && this.control.team === p.team && !p.gk) this.control.player = p;
  }
  header(p, T, foe) {
    const b = this.ball, O = this.opp(T); let win = p, bs = -9; for (const q of this.all) { const d = hyp(b.x - q.x, b.z - q.z); if (d > 1.7 || q.stun > 0 || q.cool > 0) continue; const s = q.gk ? (Math.abs(q.x) > L - 16 ? 1.25 + 0.5 * q.a.gkPos : 0) : q.a.hea * 0.5 + q.a.jmp * 0.35 + ((q.h || 182) - 175) * 0.018 + q.a.str * 0.15 - d * 0.25 + this.r() * 0.5 + (q === b.target ? 0.3 : 0); if (s > bs) { bs = s; win = q; } }
    p = win; T = this.teams[p.team]; foe = b.last && b.last.team !== p.team;
    if (this.off && this.off.has(p) && b.last.team === p.team) { T.stats.off++; this.emit("offside", { p, team: p.team }); this.restart({ type: "free", team: 1 - p.team, x: p.x, z: p.z, off: true }); return; }
    if (p.gk) { this.take(p, true); p.hands = true; this.outbox.push({ type: "act", p, kind: "catch", c: 0 }); this.emit("claim", { p }); return; }
    if (b.y < 1.7 && this.pressure(p, 2.2) < 0.2 && this.r() < p.a.ctl) { b.vx *= 0.1; b.vz *= 0.1; b.vy = -1; b.y = 0.9; this.take(p); return; } // chest it down
    this.outbox.push({ type: "act", p, kind: "header", c: 0.05 }); const u = this.U(T, p.x), { d } = shotGeometry(u, p.z); if (!foe && b.passFrom && b.passFrom.team === p.team && b.passFrom !== p) { b.passFrom.st.passOk++; T.stats.passOk++; b.recvAge = 0; }
    if (d < 13.5 && u < L - 0.8) { const press = this.pressure(p, 2.2); b.passFrom = foe ? null : b.passFrom; this.strike(p, T, { head: true, tz: (this.r() < 0.5 ? -1 : 1) * GW * 0.68, ty: this.r() < 0.6 ? 0.5 : 1.7, xg: xgOf(u, p.z * T.side, 1, press, this.laneCount(p, T)), press, pen: 0, d, power: 0.6, set: b.set }); return; }
    if (foe) { p.st.inter++; T.stats.inter++; } let best = null, bv = 9; for (const q of T.players) { if (q === p || q.gk) continue; const dd = hyp(q.x - p.x, q.z - p.z), s = Math.abs(dd - 9) + (this.U(T, q.x) < u ? 3 : 0); if (dd > 4 && dd < 20 && s < bv) { bv = s; best = q; } }
    const an = best && this.r() < 0.45 + 0.4 * p.a.hea ? Math.atan2(best.z - p.z, best.x - p.x) : Math.atan2(this.r.n() * 0.6, T.side), sp = u < -25 ? 13 : 8.5; b.vx = Math.cos(an) * sp; b.vz = Math.sin(an) * sp; b.vy = u < -25 ? 5 : 1.5; b.last = p; b.target = best; b.kickAge = 0; b.passFrom = null; p.cool = 0.4; this.off = null;
  }

  // ------------------------------------------------------------ tackles and fouls
  contests() {
    const b = this.ball, p = b.owner; if (!p) return; const T = this.teams[p.team], O = this.opp(T); if (p.gk && p.hands) return;
    for (const q of O.players) {
      if (q.gk && Math.abs(q.x - b.x) > 1.4) continue; if (q.cool > 0 || (q.stun > 0 && !q.slide)) continue; const d = hyp(b.x - q.x, b.z - q.z), R = q.slide ? 1.25 : 0.92; if (d > R) continue; if (this.control && this.control.player === q && !q.slide && d > 0.75) continue;
      q.cool = 0.5 + this.r() * 0.25; const behind = Math.cos(angDiff(Math.atan2(q.z - p.z, q.x - p.x), p.yaw)) < -0.35, v = hyp(p.vx, p.vz), win = clamp(0.25 + (q.a.tck * 0.65 + q.a.str * 0.2 + q.a.int * 0.15 - (p.a.dri * 0.55 + p.a.agi * 0.2 + p.a.str * 0.25)) * 0.95 + (behind ? -0.16 : 0.03) + (q.slide ? 0.12 : 0) + (p.act ? 0.1 : 0) - v * 0.006 - T.edge * 0.06, 0.06, 0.8), roll = this.r();
      if (q.gk ? roll < 0.45 + 0.35 * q.a.gkRef : roll < win) { q.st.tackles++; O.stats.tackles++; p.st.lost++; this.emit("tackle", { p: q, on: p }); p.stun = 0.35; p.act = null; b.passFrom = null; b.owner = null; b.last = q; b.target = null; b.kickAge = 0.4; if (q.gk || this.r() < 0.62) { b.owner = null; p.cool = 0.6; this.take(q); if (q.gk) q.hands = true; } else { const an = Math.atan2(b.z - p.z, b.x - p.x) + this.r.n(); b.vx = Math.cos(an) * 5; b.vz = Math.sin(an) * 5; b.vy = 0.8; p.cool = 0.4; q.cool = 0.25; } return; }
      const foul = this.r() < (0.055 + (behind ? 0.13 : 0) + (q.slide ? 0.16 : 0)) * (0.6 + 0.8 * q.a.agg); if (foul) { this.foul(q, p); return; }
      q.stun = 0.35 + 0.35 * p.a.dri; p.st.dribbles++; this.outbox.push({ type: "beaten", p: q, by: p }); return;
    }
  }
  foul(q, p) {
    const O = this.teams[q.team], T = this.teams[p.team]; O.stats.fouls++; const u = this.U(T, p.x), pen = u > L - 16.5 && Math.abs(p.z) < 20.15; const card = this.r() < 0.13 + (pen ? 0.1 : 0) && !q.yellow; if (card) { q.yellow = 1; O.stats.yellow++; }
    this.emit("foul", { p: q, on: p, card, pen }); this.outbox.push({ type: "act", p, kind: "fall", c: 0 }); p.stun = 1.4; this.restart(pen ? { type: "penalty", team: T.i, x: (L - 11) * T.side, z: 0 } : { type: "free", team: T.i, x: clamp(p.x, -L + 2, L - 2), z: clamp(p.z, -W + 0.5, W - 0.5) });
  }

  // ------------------------------------------------------------ goals, out of play, restarts
  bounds() {
    const b = this.ball, sd = Math.sign(b.x); if (b.owner && !b.owner.act && Math.abs(b.x) <= L + BR && Math.abs(b.z) <= W + BR) return;
    if (b.inNet && Math.abs(b.x) > L + BR) { this.goal(sd); return; }
    if (Math.abs(b.x) > L + BR) { const defT = this.teams.find((T) => -T.side === sd), last = b.last ? b.last.team : defT.i; if (b.shot && !b.shot.done) b.shot.done = true; if (last === defT.i) { const A = this.opp(defT); A.stats.corners++; this.emit("corner", { team: A.i }); this.restart({ type: "corner", team: A.i, x: (L - 0.3) * sd, z: (W - 0.3) * (Math.sign(b.z) || 1) }); } else { this.emit("goalkick", { team: defT.i, shot: b.shot }); this.restart({ type: "goalkick", team: defT.i, x: (L - 5.5) * sd, z: 5 * (Math.sign(b.z) || 1) }); } return; }
    if (Math.abs(b.z) > W + BR) { const last = b.last ? b.last.team : 0; this.restart({ type: "throw", team: 1 - last, x: clamp(b.x, -L + 1, L - 1), z: Math.sign(b.z) * (W + 0.15) }); }
  }
  goal(sd) {
    const T = this.teams.find((t) => t.side === sd), b = this.ball, s = b.shot && b.shot.team === T.i ? b.shot : this.shots.length && this.t - this.shots.at(-1).t0 < 2.5 && this.shots.at(-1).team === T.i ? this.shots.at(-1) : null; this.score[T.i]++; let own = false, scorer = s ? s.p : b.last;
    if (s) { s.res = "goal"; s.done = true; this.creditSot(s); s.p.st.goals++; if (s.assist) s.assist.st.assists++; } else if (scorer && scorer.team !== T.i) own = true; else if (scorer) scorer.st.goals++;
    this.emit("goal", { p: scorer, team: T.i, own, assist: s && s.assist, shot: s, score: [...this.score] }); this.restart({ type: "kickoff", team: 1 - T.i, x: 0, z: 0, after: 4.2, scorer });
  }
  restart(R, first) {
    const b = this.ball; if (b.owner) { b.owner.hands = false; b.owner.act = null; } b.owner = null; b.shot = null; b.target = null; b.passFrom = null; b.set = null; this.off = null; this.phase = "dead"; const T = this.teams[R.team]; R.t = 0; R.placed = false;
    R.wait = first ? 0 : R.after || { throw: 0.7, goalkick: 1.5, corner: 1.5, free: 1.6, penalty: 2.2, kickoff: 1 }[R.type]; R.cut = R.type !== "throw"; R.go = R.wait + { throw: 1.3, goalkick: 1.3, corner: 1.7, free: 1.5, penalty: 2.2, kickoff: first ? 1.6 : 1.3 }[R.type]; this.dead = R;
  }
  stepDead() {
    const R = this.dead, b = this.ball, T = this.teams[R.team], O = this.opp(T); R.t += DT;
    if (R.scorer && !R.placed) { const s = R.scorer, C = this.teams[s.team]; if (R.t < R.wait) { const gx = clamp(s.x + 0, -L, L); s.setTarget = { x: R.cx ?? (R.cx = Math.sign(gx) * (L - 4)), z: R.cz ?? (R.cz = (Math.sign(s.z) || 1) * (W - 5)), v: 0.8 }; for (const q of C.players) if (q !== s && !q.gk && hyp(q.x - s.x, q.z - s.z) < 35) q.setTarget = { x: s.x + Math.cos(q.k * 2) * 1.5, z: s.z + Math.sin(q.k * 2) * 1.5, v: 0.8 }; } }
    if (R.t >= R.wait && !R.placed) { R.placed = true; this.place(R, T, O); if (R.cut) { this.outbox.push({ type: "cut", kind: R.type }); } this.emit("restart", { kind: R.type, team: T.i }); }
    if (!R.placed) return; b.x = R.x; b.z = R.z; b.y = R.type === "throw" ? 1.9 : BR; b.vx = b.vy = b.vz = 0; b.held = true; const k = R.taker, dir = Math.atan2(-k.z, T.side * L - k.x);
    if (R.type === "throw") { k.setTarget = { x: R.x, z: R.z + Math.sign(R.z) * 0.25, v: 0.95, look: { x: R.x, z: 0 } }; if (hyp(k.x - R.x, k.z - R.z) < 0.7) { b.x = k.x; b.z = k.z; b.y = 2.05; } else { b.x = R.x; b.y = BR; } }
    else if (R.t > R.go - 0.55 && R.type !== "kickoff") k.setTarget = { x: b.x - Math.cos(R.aim ?? dir) * 0.45, z: b.z - Math.sin(R.aim ?? dir) * 0.45, v: 0.9, look: b };
    const user = this.control && this.control.team === R.team; if (R.t >= R.go && (R.type !== "throw" || hyp(k.x - R.x, k.z - R.z) < 0.9 || R.t > R.go + 3)) this.takeRestart(R, T, O);
  }
  place(R, T, O) { // walk (or cut) everybody into their set-piece positions
    const put = (p, x, z, look) => { p.x = clamp(x, -L - 2, L + 2); p.z = clamp(z, -W - 1, W + 1); p.vx = p.vz = 0; p.dive = p.slide = p.act = null; p.stun = 0; p.run = 0; p.yaw = p.pyaw = Math.atan2((look?.z ?? R.z) - p.z, (look?.x ?? R.x) - p.x); p.px_ = p.x; p.pz_ = p.z; }, s = T.side, b = this.ball; b.inNet = 0;
    for (const p of this.all) { p.setTarget = null; if (R.cut) { p.dive = null; p.hands = false; } } const out = (X) => X.players.filter((p) => !p.gk), GKs = [T, O].map((X) => X.players.find((p) => p.gk));
    if (R.type === "kickoff") {
      for (const X of this.teams) { X.lineU = -22; X.hasK = 0.5; for (const p of X.players) { const u = p.gk ? -L + 3 : Math.min(-1.2, -40 + p.tier * 38 + 5), w = p.w0 * 0.85; let x = u * X.side, z = w * X.side; if (X !== T && hyp(x, z) < 9.6) { const n = 9.6 / (hyp(x, z) || 1); x = x * n || -9.6 * X.side; z *= n; } put(p, x, z, { x: 0, z: 0 }); } }
      const f = out(T).sort((a, c) => c.tier - a.tier); R.taker = f[0]; put(f[0], -0.45 * s, 0.1, { x: 0, z: 0 }); put(f[1], -1.5 * s, 7.5, { x: 0, z: 0 });
    } else if (R.type === "corner") {
      const A = out(T), D = out(O), cz = Math.sign(R.z), kick = A.reduce((m, p) => (p.a.crs > m.a.crs && p.cat !== "FWD" ? p : m), A.find((p) => p.cat !== "FWD") || A[0]); R.taker = kick; put(kick, R.x + 1.1 * s * 0.6, R.z + cz * 0.9);
      const box = A.filter((p) => p !== kick).sort((a, c) => c.a.hea + (c.h || 180) / 200 - a.a.hea - (a.h || 180) / 200), sp = [[6.2, 2.2], [7.5, -2.5], [9.5, 0.5], [11.5, -5], [12, 4.5], [17.5, -1], [20, 9]]; box.forEach((p, i) => (i < 7 ? put(p, (L - sp[i][0]) * s, sp[i][1] * cz + this.r() - 0.5) : put(p, (3 - i) * 2.6 * s, (i - 8) * 14)));
      const dm = D.sort((a, c) => c.a.hea - a.a.hea); dm.forEach((p, i) => { if (i < 6) put(p, (L - sp[i][0] + 1.0) * s, sp[i][1] * cz + 0.4); else if (i === 6) put(p, (L - 0.9) * s, 3.0 * cz); else if (i === 7) put(p, (L - 5) * s, 5.5 * cz); else if (i === 8) put(p, (L - 18) * s, 6 * cz); else put(p, (i - 9) * 6 * s + 4 * s, (i - 9) * 10); }); put(GKs[1], (L - 0.9) * s, 0.4 * cz); put(GKs[0], (-L + 14) * s, 0); R.aim = Math.atan2(-cz, -0.25 * s);
    } else if (R.type === "goalkick") { for (const X of this.teams) { X.lineU = X === T ? -30 : -6; X.hasK = X === T ? 1 : 0; for (const p of out(X)) { const u = X === T ? -33 + p.tier * 44 : -14 + p.tier * 34; put(p, u * X.side, p.w0 * 0.92 * X.side); } } R.taker = GKs[0]; put(GKs[0], R.x - 1.6 * s, R.z + 0.6, { x: 0, z: 0 }); put(GKs[1], (L - 7) * s, 0); R.aim = s > 0 ? 0 : Math.PI; }
    else if (R.type === "penalty") { const A = out(T); R.taker = A.reduce((m, p) => ((p.a.pen || p.a.fin) > (m.a.pen || m.a.fin) ? p : m), A[0]); let i = 0; for (const p of [...A, ...out(O)]) if (p !== R.taker) { put(p, (L - 18.5 - (i % 3) * 1.6) * s, -13 + i * 1.4); i++; } put(R.taker, R.x - 2.6 * s, -0.9 * s); put(GKs[1], (L - 0.25) * s, 0); put(GKs[0], (-L + 6) * s, 0); R.aim = s > 0 ? 0 : Math.PI; }
    else if (R.type === "free") {
      const u = this.U(T, R.x), d = hyp(L - u, R.z), A = out(T); R.direct = d < 29 && Math.abs(R.z) < 17 && !R.off; R.taker = R.direct ? A.reduce((m, p) => (p.a.fk + p.a.crv * 0.4 > m.a.fk + m.a.crv * 0.4 ? p : m), A[0]) : A.reduce((m, p) => (hyp(p.x - R.x, p.z - R.z) < hyp(m.x - R.x, m.z - R.z) ? p : m), A[0]);
      const g = Math.atan2(-R.z, s * L - R.x); R.aim = g; for (const X of this.teams) { const has = X === T, ub = this.U(X, R.x), ln = clamp(ub * 0.62 - (has ? 9 : 14), -38, 12); X.lineU = ln; for (const p of out(X)) { let uu = ln + p.tier * (has ? 40 : 27), w = p.w0 * (has ? 0.9 : 0.65) + R.z * X.side * 0.2; if (has) uu = Math.min(uu, L - 9); put(p, uu * X.side, w * X.side); } } put(R.taker, R.x - Math.cos(g) * 1.9 - Math.sin(g) * 0.5, R.z - Math.sin(g) * 1.9 + Math.cos(g) * 0.5);
      if (R.direct) { const wl = out(O).sort((a, c) => a.tier - c.tier).slice(2, 6); wl.forEach((p, i) => put(p, R.x + Math.cos(g) * 9.2 - Math.sin(g) * (i - 1.5) * 0.66, R.z + Math.sin(g) * 9.2 + Math.cos(g) * (i - 1.5) * 0.66)); put(GKs[1], (L - 1.2) * s, -Math.sign(R.z || 1) * -0.9); }
      for (const p of this.all) if (p.team !== T.i) { const dd = hyp(p.x - R.x, p.z - R.z); if (dd < 9.1) { const n = 9.15 / (dd || 1); p.x = R.x + (p.x - R.x || 1) * n; p.z = R.z + (p.z - R.z) * n; p.px_ = p.x; p.pz_ = p.z; } }
    } else if (R.type === "throw") { const A = out(T); R.taker = A.reduce((m, p) => { const f = (q) => hyp(q.x - R.x, q.z - R.z) - (q.cat === "DEF" && Math.abs(q.w0) > 15 ? 8 : 0) + (q.cat === "FWD" ? 6 : 0); return f(p) < f(m) ? p : m; }, A[0]); }
    if (R.cut) this.collide(); for (const p of this.all) { p.px_ = p.x; p.pz_ = p.z; if (R.cut && p !== R.taker) p.setTarget = { x: p.x, z: p.z, v: 0.2, look: { x: R.x, z: R.z } }; }
  }
  takeRestart(R, T, O) {
    const b = this.ball, k = R.taker; b.held = false; this.phase = "live"; for (const p of this.all) { p.setTarget = null; p.think = 0.2; } b.owner = k; b.last = k; k.hold = 1; k.act = null; k.hands = false; b.kickAge = 0; const s = T.side; this.noOffside = R.type !== "free";
    if (R.type === "penalty") { const tz = (this.r() < 0.5 ? -1 : 1) * GW * (0.6 + 0.22 * this.r()); this.startAct(k, "shot", 0.18, { x: L * s, z: tz }, () => this.strike(k, T, { tz, ty: this.r() < 0.6 ? 0.4 : 1.6, xg: 0.78, press: 0, pen: 0, d: 11, power: 0.75, fk: true, set: "Penalty" }), k.foot); return; }
    if (R.type === "corner") { const cz = Math.sign(R.z), box = T.players.filter((p) => p !== k && !p.gk && Math.hypot(p.x - L * s, p.z) < 16), q = box[(this.r() * box.length) | 0] || T.players[9]; b.set = "Corner"; this.pass(k, T, { to: q, tx: q.x - 0.8 * s, tz: q.z + cz * 0.5, d: hyp(q.x - b.x, q.z - b.z), type: "cross", air: 1.25 }); return; }
    if (R.type === "free" && R.direct && this.r() < 0.72) { const tz = -Math.sign(R.z || 1) * GW * -0.72 * (this.r() < 0.6 ? 1 : -1), u = this.U(T, k.x), { d } = shotGeometry(u, k.z); this.startAct(k, "shot", 0.18, { x: L * s, z: tz }, () => { const f = k.a.fin; this.strike(k, T, { tz, ty: 1.9, xg: clamp(0.11 - (d - 18) * 0.005, 0.03, 0.12), press: 0, pen: 0, d, power: 0.35, fk: true, set: "Free kick" }); b.vy += 1.1; }, k.foot); return; }
    if (R.type === "throw") { const near = T.players.filter((q) => q !== k && !q.gk).map((q) => ({ q, s: Math.abs(hyp(q.x - k.x, q.z - k.z) - 11) + this.pressure(q, 4) * 9 })).sort((a, c) => a.s - c.s)[0].q; const tx = clamp(near.x + near.vx * 0.5, -L + 1, L - 1), tz = clamp(near.z, -W + 1.5, W - 1.5), d = clamp(hyp(tx - k.x, tz - k.z), 4, 24); b.owner = k; this.startAct(k, "throwin", 0.25, { x: tx, z: tz }, () => { const an = Math.atan2(tz - b.z, tx - b.x), t = 0.55 + d * 0.025; b.y = 2.1; b.vx = (Math.cos(an) * d) / t; b.vz = (Math.sin(an) * d) / t; b.vy = (0.3 - 2.1) / t + 0.5 * GRAV * t; this.release(k, near); b.passFrom = null; k.cool = 0.8; this.off = null; }, "R"); return; }
    if (R.type === "goalkick" && this.r() < 0.45 + 0.3 * T.style.direct) { const f = T.players.filter((p) => p.tier > 0.5), q = f[(this.r() * f.length) | 0]; this.pass(k, T, { to: q, tx: q.x, tz: q.z, d: hyp(q.x - b.x, q.z - b.z), type: "long", air: 2.2 }); return; }
    const o = this.bestPass(k, T, 0, 0.002, true); if (o.to) this.pass(k, T, o); else { const q = T.players.filter((p) => p !== k && !p.gk).sort((a, c) => hyp(a.x - k.x, a.z - k.z) - hyp(c.x - k.x, c.z - k.z))[0]; const d = hyp(q.x - b.x, q.z - b.z); this.pass(k, T, { to: q, tx: q.x, tz: q.z, d, v0: groundV0(d, 5), type: "pass" }); }
  }
  /** play to the end without drawing; used for "skip to full time", batch runs and tests */
  finish(max = 60 * 60 * 30) { let n = 0; while (this.phase !== "over" && n++ < max) { this.step(); this.outbox.length = 0; } return this; }
}
export function segDist(px, pz, ax, az, bx, bz) { const dx = bx - ax, dz = bz - az, t = clamp(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1), 0, 1); return hyp(px - ax - dx * t, pz - az - dz * t); }
function segDist3(px, py, pz, ax, ay, az, bx, by, bz) { const dx = bx - ax, dy = by - ay, dz = bz - az, t = clamp(((px - ax) * dx + (py - ay) * dy + (pz - az) * dz) / (dx * dx + dy * dy + dz * dz || 1), 0, 1); return hyp(px - ax - dx * t, py - ay - dy * t, pz - az - dz * t); }
