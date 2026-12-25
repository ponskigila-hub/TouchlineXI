// Match engine: 22 agents and a ball, no graphics. The renderer, the instant result and the tests all run this file.
// Units are metres and seconds. x runs goal to goal (+-52.5), z across the pitch (+-34), y is up.
export const L = 52.5, W = 34, GW = 3.66, GH = 2.44, GD = 2.0, POST = 0.06, BR = 0.11, DT = 1 / 30;
const GRAV = 9.81, DRAG = 0.0125, ROLL = 1.5, BODY = 0.31; // DRAG and ROLL: ball on the grass
const airDrag = (v) => 0.0106 + 0.0134 / (1 + Math.exp((v - 13) / 2.2)); // ball in the air: the drag coefficient falls from about 0.45 to 0.2 as the ball gets faster, which is why hard shots carry and chips die
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x), lerp = (a, b, t) => a + (b - a) * t, hyp = (a, b, c = 0) => Math.sqrt(a * a + b * b + c * c); // Math.hypot is several times slower
const sig = (x) => 1 / (1 + Math.exp(-x));
const mv0 = (p) => Math.atan2(p.vz, p.vx);
const angDiff = (a, b) => { let d = (a - b) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };
function rng(seed) { let a = seed >>> 0; const f = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f.n = () => Math.sqrt(-2 * Math.log(1 - f())) * Math.cos(2 * Math.PI * f()); return f; }

// chance that a shot from here becomes a goal; coefficients fitted on the engine's own shots by tools/fit_xg.mjs
export const XG = { b0: 3.12, lnD: -1.61, a: 0.688, head: -0.713, press: -0.438, lane: -0.182 };
export function shotGeometry(u, w) { const dx = Math.max(L - u, 0.3), d = hyp(dx, w), a = Math.atan2(GW * 2 * dx, dx * dx + w * w - GW * GW); return { d, ang: a < 0 ? a + Math.PI : a }; }
export function xgOf(u, w, head = 0, press = 0, lane = 0) { const { d, ang } = shotGeometry(u, w); return clamp(sig(XG.b0 + XG.lnD * Math.log(d) + XG.a * ang + XG.head * head + XG.press * press + XG.lane * lane), 0.005, 0.95); }
// how dangerous it is to have the ball at (u,w) in the attacking frame
export const threat = (u, w) => { const d = hyp(L - u, w * 0.85); return 0.006 + 0.02 * ((u + L) / (2 * L)) + 0.3 * Math.exp(-d / 13.5) * (0.5 + 0.5 * Math.exp(-Math.abs(w) / 13)); };

// ground pass: speed needed to arrive d metres away at vEnd, and the time it takes
const arrive = (d, through) => through ? 7.4 : clamp(8.4 + d * 0.15, 9, 12.5); // pace of a ground pass when it reaches the man (m/s): firm, and firmer over distance, as players are taught
const groundV0 = (d, vEnd) => { const c = ROLL / DRAG; return Math.sqrt((vEnd * vEnd + c) * Math.exp(2 * DRAG * d) - c); };
const groundV = (v0, x) => { const c = ROLL / DRAG, s = (v0 * v0 + c) * Math.exp(-2 * DRAG * x) - c; return s > 0 ? Math.sqrt(s) : 0; };
function groundTime(v0, d) { let t = 0; const n = 6; for (let i = 0; i < n; i++) { const v = groundV(v0, ((i + 0.5) * d) / n); if (v < 0.4) return 9; t += d / n / v; } return t; }

// flies a ball D metres forward in still air: when it gets there, how high, and how far it has curled sideways
function fly(y, vh, vy, spin, top, D) { let vx = vh, vz = 0, x = 0, z = 0, t = 0; const h = 1 / 50; while (x < D && t < 5) { const s = hyp(vx, vy, vz), k = 1 - airDrag(s) * s * h, ax = -spin * vz, az = spin * vx; vx = vx * k + ax * h; vz = vz * k + az * h; vy = vy * k - (GRAV + top * vx) * h; x += vx * h; y += vy * h; z += vz * h; t += h; if (vx < 1) return { t: 5, y, z }; } return { t, y, z }; }
/** aim a lofted ball or a shot so that it really arrives at (D metres away, height ty). With time T given, the speed is chosen to arrive on time. */
function solveKick(y, D, ty, vh, spin, top, T) { let vy = (ty - y) / (D / vh) + 0.5 * GRAV * (D / vh), an = 0; for (let i = 0; i < 5; i++) { const r = fly(y, vh, vy, spin, top, D); if (T) vh = clamp(vh * (r.t / T), 4, 40); vy += (ty - r.y) / Math.max(r.t, 0.1); an = -Math.atan2(r.z, D); } return { vh, vy, an }; }

/** metres covered in one full running cycle (two steps) at speed v, measured on the motion-capture strides; sideways and backwards steps are shorter */
export const cycleLength = (v, across = 0) => (0.8 + 0.52 * v - 0.0156 * v * v) * (1 - 0.36 * across);
// what players value when they decide (compared with 95 real Premier League matches, StatsBomb open data 2015/16): bk how much of the distance lost by a pass backwards counts, gku and gkl passes to the own keeper, fw and pr reward going forward (support runs, passes), dr running into space, ls the fear of losing the ball, sh shooting from far, rx how quickly an opponent is expected to react
export const K = { bk: 0.12, gku: -17, gkl: 0.05, tk: 1.2, tw: 0.36, fw: 1.8, pr: 0.0017, dr: 0.0026, ls: 0.008, st: -5, rn: 0.5, sh: 0.8, tr: 0.02, rx: 0.2, sv: -0.08 };
const GAIN = 1.7, USUAL = 0.77; // professionals' ratings lie close together (most between 65 and 90). In the match the distance from a usual player counts 1.7 times, so that a 95 really plays differently from a 75
const PHYS = new Set(["pac", "acc", "agi", "bal", "str", "jmp", "sta", "agg"]); // playing out of position costs skill and reading of the game, not legs
const FIT = { GK: { GK: 1, DEF: 0.22, MID: 0.2, FWD: 0.18 }, DEF: { GK: 0.18, DEF: 1, MID: 0.86, FWD: 0.66 }, MID: { GK: 0.16, DEF: 0.84, MID: 1, FWD: 0.92 }, FWD: { GK: 0.15, DEF: 0.62, MID: 0.88, FWD: 1 } };

/** everything that is counted for one player in one match */
export const newStats = () => ({
  touches: 0, boxT: 0, pass: 0, passOk: 0, fwd: 0, fwdOk: 0, longA: 0, longOk: 0, crossA: 0, crossOk: 0, thrA: 0, thrOk: 0, prog: 0, f3: 0, boxP: 0, key: 0, xa: 0, assists: 0, // on the ball: passing
  shots: 0, sot: 0, goals: 0, xg: 0, big: 0, headS: 0, drbA: 0, dribbles: 0, carry: 0, carryD: 0, progC: 0, disp: 0, mis: 0, lost: 0, // shooting and carrying
  tkA: 0, tackles: 0, past: 0, inter: 0, blk: 0, clr: 0, rec: 0, press: 0, pressW: 0, duA: 0, duW: 0, aeA: 0, aeW: 0, fouls: 0, fouled: 0, yellow: 0, red: 0, off: 0, // without the ball
  dist: 0.001, hsr: 0.001, sprD: 0.001, spr: 0, top: 0.001, saves: 0, faced: 0, conc: 0, xgf: 0, claim: 0, heat: new Uint16Array(24 * 16), pos: [], def: [] }); // running and goalkeeping
const goalDist = (u, w) => hyp(L - u, w), inBox = (u, w) => u > L - 16.5 && Math.abs(w) < 20.16;

// a class with every field declared up front keeps the hot loop fast
class Player {
  constructor(p, k, team, a, fit, s) {
    this.x = 0.01; this.z = 0.01; this.vx = 0.01; this.vz = 0.01; this.yaw = 0.01; this.px_ = 0.01; this.pz_ = 0.01; this.pyaw = 0.01; this.tx = 0.01; this.tz = 0.01; this.want = 0.01; this.au = 0.01; this.aw = 0.01; this.acc = 0.01; this.turn = 0.01; this.sta = 0.999; this.cool = 0.01; this.stun = 0.01; this.think = 0.01; this.hold = 0.01; this.run = 0.01; this.runW = 0.01; this.drb = 0.01; this.inGoal = 0;
    this.k = k; this.team = team; this.a = a; this.fit = fit; this.gk = s.cat === "GK"; this.tier = clamp((s.px - 20) / 55, 0, 1); this.w0 = ((s.py - 50) / 50) * W; this.cat = s.cat; this.label = s.label; this.vmax = Math.max(6.7, 8.2 + (a.pac - USUAL) * 3.8); this.amax = 5.2 + a.acc * 3.4; const sty = new Set((p.src?.styles || []).map((x) => x.name)); this.sweep = this.gk ? clamp(0.3 + 0.7 * (a.gkPos - USUAL) + (sty.has("Rush Out") ? 0.45 : 0) + (sty.has("Footwork") ? 0.1 : 0), 0.05, 1) : 0; // sweep: how far a keeper likes to come off his line
    this.foot = p.foot; this.wf = p.wf; this.h = p.h; this.id = p.id; this.name = p.name; this.full = p.full; this.num = p.num; this.ovr = p.ovr; this.src = p.src; this.yellow = 0; this.out = false; this.down = false; // out: sent off, down: lying on the grass
    this.look = null; this.act = null; this.dive = null; this.slide = null; this.setTarget = null; this.hands = false; this.plan = null; this.dx = null; this.dz = null; this.jumpAt = 0; this.offT = 0.01; this.offX = null; this.offZ = null;
    this.ph = 0.01; this.pph = 0.01; this.bd = 0.01; this.tau = 0.01; this.hit = null; this.turnTo = null; this.jock = 0.01; this.lag = 0.01; this.space = 0.01; this.moveCd = 0.01; this.tk = null; this.move = null; this.duel = null; this.prS = -1; this.prT = -99.5; this.cx = 0.01; this.cz = 0.01; this.fast = false;
    this.st = newStats();
  }
}

export class Match {
  /** cfg: {home, away, seed, minutes (real minutes of open play)}; team: {name, players:[{...attributes, slot:{px,py,cat,label}}], style, edge} */
  constructor(cfg) {
    this.r = rng(cfg.seed ?? 1); this.playTime = (cfg.minutes || 6) * 60; this.t = 0; this.live = 0; this.half = 1; this.phase = "dead"; this.score = [0, 0]; this.events = []; this.outbox = []; this.shots = []; this.passes = []; this.control = null; this.level = cfg.level ?? 1; // level: how good the computer is against a human (0 easy, 1 normal, 2 hard)
    this.ball = { x: 0, y: BR, z: 0, vx: 0, vy: 0, vz: 0, spin: 0, top: 0, knuckle: 0, spell: 0, spot: false, /* spot: a dead ball stays on its mark until the boot arrives */ owner: null, last: null, prevTouch: null, inNet: 0, path: [] };
    this.teams = [cfg.home, cfg.away].map((t, i) => this.makeTeam(t, i)); this.all = [...this.teams[0].players, ...this.teams[1].players];
    this.restart({ type: "kickoff", team: 0, x: 0, z: 0 }, true);
  }
  makeTeam(t, i) {
    const T = { i, name: t.name, side: i ? -1 : 1, style: { press: 0.5, line: 0.5, width: 0.5, direct: 0.5, tempo: 0.5, ...t.style }, edge: t.edge || 0, // how well this side turns play into goals, set from the statistical model by tune.js
       poss: 0, lineU: -30, stats: { shots: 0, sot: 0, xg: 0, pass: 0, passOk: 0, tackles: 0, inter: 0, corners: 0, fouls: 0, saves: 0, yellow: 0, red: 0, off: 0, dist: 0, buildP: 0, highD: 0, f3T: 0, wins: 0 } };
    T.players = t.players.map((p, k) => {
      const s = p.slot, fit = (FIT[p.cat || s.cat] || FIT.MID)[s.cat], a = {};
      for (const [key, v] of Object.entries(p.a)) a[key] = clamp(USUAL + ((v * (PHYS.has(key) ? 1 : lerp(0.72, 1, fit))) / 100 - USUAL) * GAIN, 0.05, 1.15);
      a.fit = fit; const u = (s.px - 50) * 0.8, w = ((s.py - 50) / 50) * W;
      return new Player(p, k, i, a, fit, s);
    }); T.squad = T.players; // squad: everyone who started; players: everyone still on the pitch
    return T;
  }
  get minute() { const per = this.playTime / 2, m = (this.live - (this.half - 1) * per) / per * 45; return Math.min(Math.floor((this.half - 1) * 45 + m) + 1, this.half * 45); }
  emit(type, d = {}) { const e = { type, t: this.t, min: this.minute, ...d }; this.events.push(e); this.outbox.push(e); return e; }
  U(team, x) { return x * team.side; }
  cut(p, c) { // seconds until p can cut across the run of player c
    const dx = c.x - p.x, dz = c.z - p.z, s = p.vmax * 0.93, A = c.vx * c.vx + c.vz * c.vz - s * s, B = dx * c.vx + dz * c.vz, C = dx * dx + dz * dz;
    return clamp((A < -0.01 ? (-B - Math.sqrt(Math.max(B * B - A * C, 0))) / A : B < 0 ? C / (-2 * B) : 5) + Math.max(p.stun, 0), 0, 5);
  }
  opp(team) { return this.teams[1 - team.i]; }

  // ------------------------------------------------------------ main step
  step() {
    const b = this.ball; this.t += DT; for (const p of this.all) { p.px_ = p.x; p.pz_ = p.z; p.pyaw = p.yaw; p.pph = p.ph; } b.px = b.x; b.py = b.y; b.pz = b.z;
    if (this.phase === "over") { for (const p of this.all) this.steer(p, p.x, p.z, 0); return; }
    if (this.phase === "dead") this.stepDead();
    else { this.live += DT; if (b.owner) this.teams[b.owner.team].poss += DT; }
    this.predict(); this.shape();
    for (const T of this.teams) this.teamBrain(T);
    for (const p of this.all) if (p.out && !(this.dead?.by === p && this.phase === "dead" && this.dead.t < 2.8)) this.steer(p, p.x * 0.4, -W - 3.2, 0.42, null); // a man who was sent off walks to the far touchline
    if (b.owner && this.phase === "live") this.ownerBrain(b.owner);
    for (const p of this.all) this.integrate(p);
    this.collide();
    for (let i = 0; i < 4; i++) { this.part = (i + 1) / 4; this.ballStep(DT / 4); }
    if (this.phase === "live") { this.contests(); this.bounds(); }
    if (this.phase === "live" && this.live >= (this.playTime / 2) * this.half && !this.danger()) this.endHalf();
    if ((this.tick = (this.tick || 0) + 1) % 6 === 0 && this.phase === "live") for (const p of this.all) { if (p.out) continue; const T = this.teams[p.team], u = this.U(T, p.x), w = p.z * T.side; p.st.heat[clamp(((u + L) / (2 * L) * 24) | 0, 0, 23) * 16 + clamp(((w + W) / (2 * W) * 16) | 0, 0, 15)]++; }
  }
  danger() { const b = this.ball; return this.live < (this.playTime / 2) * this.half + 6 && (b.shot || Math.abs(b.x) > 34); }
  endHalf() {
    if (this.half === 1) { this.half = 2; this.emit("half"); for (const T of this.teams) T.side *= -1; for (const p of this.all) p.sta = Math.min(1, p.sta + 0.12); this.live = this.playTime / 2; this.restart({ type: "kickoff", team: 1, x: 0, z: 0 }, true); }
    else { this.phase = "over"; this.ball.owner = null; this.emit("full"); }
  }

  // ------------------------------------------------------------ prediction shared by everybody
  predict() {
    const b = this.ball, P = b.path; let { x, y, z, vx, vy, vz } = b; const h = 0.1, spin = b.spin, top = b.top;
    for (let i = 0; i < 30; i++) { P[i] = P[i] || {}; P[i].x = x; P[i].y = y; P[i].z = z; const s = hyp(vx, vy, vz), k = 1 - (y > 0.25 ? airDrag(s) : DRAG) * s * h; vx *= k; vz *= k; vy *= k; if (y > BR + 0.02 || vy > 0.5) { if (spin || top) { const ax = -spin * vz * h; vz += spin * vx * h; vx += ax; vy -= top * hyp(vx, vz) * h; } vy -= GRAV * h; y += vy * h; if (y < BR) { y = BR; vy = -vy * 0.55; vx *= 0.88; vz *= 0.88; if (vy < 0.8) vy = 0; } } else { const v = hyp(vx, vz), n = Math.max(0, v - ROLL * h); if (v > 0) { vx *= n / v; vz *= n / v; } } x += vx * h; z += vz * h; }
  }
  reach(p, maxY = 1.0) { // earliest moment this player can meet the free ball
    const P = this.ball.path, v = p.vmax * 0.92;
    for (let i = 0; i < 30; i++) { const q = P[i]; if (q.y > maxY || Math.abs(q.x) > L + 1 || Math.abs(q.z) > W + 1) continue; const d = hyp(q.x - p.x, q.z - p.z), t = Math.max(0, d - 0.45) / v + (p.stun > 0 ? p.stun : 0.12); if (t <= i * 0.1 + 0.05) return { t: i * 0.1, x: q.x, z: q.z, y: q.y }; }
    const q = P[29]; return { t: 3 + hyp(q.x - p.x, q.z - p.z) / v, x: clamp(q.x, -L, L), z: clamp(q.z, -W, W), y: q.y };
  }

  fetch(p, r) { const b = this.ball, dx = b.x - p.x, dz = b.z - p.z, slow = hyp(b.vx - p.vx, b.vz - p.vz) < 3; if (slow && b.y < 1 && hyp(dx, dz) < 1.6) this.steer(p, b.x + b.vx * 0.3 + dx, b.z + b.vz * 0.3 + dz, 1, null); else this.steer(p, r.x, r.z, 1, b); } // to where he can meet the ball; the last step is right onto it, not alongside
  // ------------------------------------------------------------ team shape
  shape() {
    const b = this.ball, inPoss = b.owner ? b.owner.team : b.last ? b.last.team : 0;
    for (const T of this.teams) {
      const ub = clamp(this.U(T, b.x), -L, L), wb = b.z * T.side, has = inPoss === T.i, S = T.style, O = this.opp(T);
      const us = O.players.filter((p) => !p.gk).map((p) => this.U(T, p.x)).sort((a, c) => c - a); // opponents nearest their own goal, in this team's frame
      T.offside = Math.max(us[0], ub, 0); T.has = has;
      T.hasK = (T.hasK ?? 0.5) + ((has ? 1 : 0) - (T.hasK ?? 0.5)) * K.tr; // transitions take a moment, as in real teams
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
    if (live && !own) { order = T.players.filter((p) => !p.gk || Math.abs(b.x + T.side * L) < 20 + 26 * p.sweep).map((p) => ({ p, r: this.reach(p, p.gk ? 2.4 : 2.0) })).sort((a, c) => a.r.t - c.r.t); if (b.target && b.target.team === T.i && b.kickAge < 2.5) { const q = order.find((o) => o.p === b.target); if (q) { order = [q, ...order.filter((o) => o !== q)]; } } }
    else if (live && !mine) { // who goes to the ball: whoever can cut the carrier off first, preferring players already between him and the goal, and without two players swapping the job every step
      const ub = this.U(T, b.x), slow = hyp(own.vx, own.vz) < 3; order = T.players.filter((p) => !p.gk && p !== me).map((p) => ({ p, d: this.cut(p, own) + (this.U(T, p.x) > ub + 1 ? 0.55 : 0) + (p.cat === "DEF" && ub > 5 && slow ? 0.8 : 0) - (p === T.first ? 0.35 : 0) })).sort((a, c) => a.d - c.d); T.first = order[0]?.p;
      const c = this.control; T.sit = me && !c.second && hyp(me.x - b.x, me.z - b.z) < 9 && (this.U(T, me.x) < ub + 1.5 || hyp(me.x - b.x, me.z - b.z) < 2.2); // a human is on it: team-mates cover instead of diving in
    }
    // marking: greedy, most dangerous attackers first
    const marks = new Map();
    if (live && !mine && !T.has) { const atk = O.players.filter((p) => !p.gk && p !== own).sort((a, c) => threat(this.U(O, c.x), c.z) - threat(this.U(O, a.x), a.z)), free = new Set(T.players.filter((p) => !p.gk && p !== order[0]?.p && p !== order[1]?.p && p !== me)); for (const q of atk.slice(0, 7)) { let best = null, bd = 13; for (const p of free) { const d = hyp(p.au * T.side - q.x, p.aw * T.side - q.z) * 0.7 + hyp(p.x - q.x, p.z - q.z) * 0.3; if (d < bd) { bd = d; best = p; } } if (best) { marks.set(best, q); free.delete(best); } } }
    const ub = this.U(T, b.x); if (live && mine) T.near = T.players.filter((p) => !p.gk && p !== own && p !== me).map((p) => ({ p, d: hyp(p.x - b.x, p.z - b.z) })).sort((a, c) => a.d - c.d).slice(0, 3).map((o) => o.p);
    for (const p of T.players) {
      if (p === own) continue; if (p.setTarget) { this.steer(p, p.setTarget.x, p.setTarget.z, p.setTarget.v ?? 0.6, p.setTarget.look); continue; }
      if (p === me && live) { this.userMove(p); continue; }
      if (p.gk) { this.keeper(T, p, order); continue; }
      let x = p.au * T.side, z = p.aw * T.side, v = 0.32;
      if (live && !own && order[0]) {
        const o = order.findIndex((q) => q.p === p);
        if (o === 0 || (o === 1 && order[1].r.t < order[0].r.t + 0.5 && b.target !== order[0].p)) { const r = order[o].r; if (b.y > 1.2 && this.t > (p.jumpAt || 0)) for (const i of [2, 3]) { const q = b.path[i]; if (q.y > 1.5 && q.y < 2.5 && hyp(q.x - p.x - p.vx * i * 0.1, q.z - p.z - p.vz * i * 0.1) < 1) { p.jumpAt = this.t + 1.6; this.outbox.push({ type: "act", p, kind: "jump", c: i * 0.1 }); break; } } this.fetch(p, r); continue; }
      }
      if (live && own && !mine) {
        const i = order.findIndex((q) => q.p === p);
        if (i === 0 && !own.gk) { this.engage(T, p, own, ub, T.sit ? 4.2 : 0); continue; }
        if (i === 1 && !own.gk && ub < 26) { // second defender: covers behind the first on the inside, and doubles up when the ball gets near the box
          const gx = -L * T.side - b.x, gz = -b.z, g = hyp(gx, gz) || 1, near = ub < -20 && hyp(p.x - b.x, p.z - b.z) < 8, k = near ? 2.3 : 5.5, late = this.U(T, p.x) > ub; if (near || hyp(p.x - b.x, p.z - b.z) < 1.7) this.tryTackle(p, own, false);
          this.steer(p, b.x + own.vx * 0.35 + (gx / g) * k, b.z + own.vz * 0.35 + (gz / g) * k - Math.sign(b.z || 1) * 1.2, late || hyp(own.vx, own.vz) > 4 ? 1 : 0.85, b); continue;
        }
        const q = marks.get(p);
        if (q) { const gx = -L * T.side - q.x, gz = -q.z, g = hyp(gx, gz) || 1, m = clamp(0.16 - this.U(T, q.x) / 50, 0.05, 0.9), sag = 1.3 + Math.min(3.2, hyp(b.x - q.x, b.z - q.z) * 0.085), tx = q.x + (gx / g) * sag + (b.x - q.x) * 0.04, tz = q.z + (gz / g) * sag + (b.z - q.z) * 0.04; x = lerp(x, tx, m); z = lerp(z, tz, m); v = 0.55 + 0.4 * m; }
        if (ub < -5) v = Math.max(v, 0.75); if (this.U(T, p.x) > ub + 1 && ub < 18) v = Math.max(v, 0.92); // caught on the wrong side of the ball: run back
      }
      if (live && mine) { const r = this.support(T, p, own, x, z); x = r.x; z = r.z; v = r.v; }
      const d = hyp(x - p.x, z - p.z), far = hyp(p.x - b.x, p.z - b.z) > 22; if (d > 9) v = Math.max(v, far ? 0.5 : 0.72); if (d > 18) v = Math.max(v, 0.9); if (d < 5 && far) v = Math.min(v, 0.12 + d * 0.05); // away from the ball players walk and jog into position, as real ones do
      this.steer(p, x, z, v, b);
    }
  }
  /** first defender: sprint to a point on the carrier's path, slow down goal-side of him, stay on his toes and pick the moment to tackle. keep: distance to hold instead of attacking the ball, -1: always attack it */
  engage(T, p, own, ub, keep = 0) {
    const b = this.ball; if (p.lag > 0) { p.lag -= DT; return; } if (p.tk) return; // sold by a feint, or already in the tackle
    const gx = -L * T.side - b.x, gz = -b.z * 0.9, g = hyp(gx, gz) || 1, ux = gx / g, uz = gz / g, dx = p.x - b.x, dz = p.z - b.z, d = hyp(dx, dz), run = hyp(own.vx, own.vz), side = dx * ux + dz * uz, hunt = keep < 0 || (!keep && (ub < 6 + T.style.press * 32 || run > 4 || own.hold > 3)), still = hunt && run < 2.2 && p.jock > 0.7, gap = keep > 0 ? keep : hunt ? 1.15 : 4.6;
    if (d < 2.2) { if (p.prS !== b.spell) { p.prS = b.spell; p.prT = this.t; p.st.press++; } p.jock += DT; } else p.jock = 0;
    if (still) this.steer(p, b.x + b.vx * 0.1, b.z + b.vz * 0.1, 0.9, b); // the carrier has stopped to shield the ball: go around him and at it
    else if (side > 0.2 || d > 3.4) { const t = Math.min(this.cut(p, own), 1.4) * (d > 2.6 ? 0.9 : 0.3); this.steer(p, b.x + own.vx * t + ux * gap, b.z + own.vz * t + uz * gap, d > gap + 1.6 || run > 4 ? 1 : 0.72, b); }
    else this.steer(p, own.x + own.vx * 0.4 + ux * 0.9, own.z + own.vz * 0.4 + uz * 0.9, 1, null); // beaten: get back shoulder to shoulder
    if (hunt) this.tryTackle(p, own, side < 0.2);
  }
  tryTackle(p, own, chasing) { // a tackle is a decision: more likely when the ball is loose from the foot, after waiting for the moment, or when the carrier is winding up a kick
    const b = this.ball, d = hyp(p.x - b.x, p.z - b.z); if (p.tk || p.cool > 0 || p.stun > 0 || p.slide || d > 1.7) { if (chasing && this.control?.player !== p && !p.tk && !p.slide && p.stun <= 0 && p.cool <= 0 && d < 2.4 && this.U(this.teams[p.team], b.x) < -14 && this.r() < DT * (p.yellow ? 0.3 : 1.1) * p.a.agg) this.startSlide(p, b); return; }
    const loose = hyp(b.x - own.x, b.z - own.z) > 0.78 ? 1 : 0, ai = (this.control?.player === p ? 1.9 : p.yellow ? 0.5 : 1) * (this.control && this.control.team !== p.team ? [0.6, 1, 1.35][this.level] : 1); // a booked player thinks twice
    if (this.r() < DT * ai * (K.tk + 1.6 * p.a.agg + 2 * loose + (chasing ? 0.9 : 0) + Math.min(p.jock, 1.6) * 0.8) * (own.act ? 1.7 : 1)) this.startTackle(p);
  }
  startTackle(p) { if (p.tk || p.slide || p.stun > 0 || p.act || p.cool > 0) return; p.tk = { t: 0, hit: false }; p.cool = 0.75 + this.r() * 0.3; this.outbox.push({ type: "act", p, kind: "tackle", c: 0.2 }); }
  support(T, p, own, x, z) {
    const b = this.ball, u = this.U(T, p.x), ub = this.U(T, b.x), side = T.side, near = hyp(p.x - b.x, p.z - b.z);
    p.run = Math.max(0, p.run - DT);
    // runs in behind: forwards and wide men, more often for quick players with the right play style
    if (p.run <= 0 && p.tier > 0.5 && ub > -25 && near < 38 && this.r() < DT * (K.rn + 0.5 * p.a.pos * p.a.pac + 0.2 * T.style.direct)) { p.run = 1.4 + this.r() * 1.6; let gap = -1; const D = this.opp(T).players; for (let i = 0; i < 5; i++) { const w = clamp(p.z * side + (i - 2) * 5, -27, 27) * 0.85, x = (T.offside + 3) * side; let m = 12; for (const q of D) if (!q.gk) m = Math.min(m, hyp(q.x - x, q.z - w * side)); m += this.r() * 2 - Math.abs(i - 2) * 0.5; if (m > gap) { gap = m; p.runW = w; } } } // aim the run at the widest gap in the defence
    if (p.run > 0) { const lim = T.offside - 0.4, tu = b.passTo === p ? L - 6 : u > lim - 0.5 ? lim : Math.min(lim + 6, L - 7); return { x: tu * side, z: p.runW * side, v: 1 }; }
    // the nearest three offer themselves: each looks for a spot around the ball where the pass is open, spread out from the others
    const rank = T.near ? T.near.indexOf(p) : -1; if (rank >= 0 && !(ub > K.st && p.tier > 0.6 && rank)) {
      p.offT -= DT; if (p.offT <= 0) {
        p.offT = 0.25 + this.r() * 0.15; let best = -99; const O = this.opp(T).players, far = 12 + 3 * rank;
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * 6.283, cx = b.x + Math.cos(a) * far, cz = b.z + Math.sin(a) * far; if (Math.abs(cx) > L - 3 || Math.abs(cz) > W - 2) continue; let lane = 6, room = 8; for (const q of O) { const qx = q.x + q.vx * 0.4, qz = q.z + q.vz * 0.4; lane = Math.min(lane, segDist(qx, qz, b.x, b.z, cx, cz)); room = Math.min(room, hyp(qx - cx, qz - cz)); }
          let s = Math.min(lane, 3.5) * 1.1 + Math.min(room, 7) * 0.45 - hyp(cx - p.x, cz - p.z) * 0.16 - hyp(cx - x, cz - z) * 0.07 + Math.cos(a) * side * K.fw; for (const q of T.near) if (q !== p && q.offX !== null) s -= Math.max(0, 9 - hyp(q.offX - cx, q.offZ - cz)) * 0.35; if (this.U(T, cx) > T.offside - 0.5) s -= 3; if (s > best) { best = s; p.offX = cx; p.offZ = cz; }
        }
      }
      if (p.offX !== null) return { x: p.offX, z: p.offZ, v: hyp(p.offX - p.x, p.offZ - p.z) > 5 || this.pressure(own) > 0.3 ? 0.95 : 0.6 };
    } else p.offX = null;
    // penalty box: attack near post, far post and the penalty spot when the ball is wide
    if (ub > 26 && Math.abs(b.z) > 13 && p.tier > 0.55) { const slots = [[L - 6, -Math.sign(b.z * side) * -2.5], [L - 7, Math.sign(b.z * side) * -4.5], [L - 12, 0], [L - 17, Math.sign(b.z * side) * -6]], s = slots[p.k % 4]; return { x: Math.min(s[0], Math.max(T.offside, ub) - 0.3) * side, z: s[1] * side, v: 0.9 }; }
    // otherwise find a passing lane near the anchor
    if (near < 26) {
      let best = -9, bx = x, bz = z; const O = this.opp(T);
      for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.283 + p.k, rr = i ? 4.5 : 0, cx = clamp(x + Math.cos(a) * rr, -L + 2, L - 2), cz = clamp(z + Math.sin(a) * rr, -W + 1, W - 1); let open = 9; for (const q of O.players) { const d = segDist(q.x, q.z, b.x, b.z, cx, cz); if (d < open) open = d; } const s = Math.min(open, 5) * 0.5 - hyp(cx - x, cz - z) * 0.1 - Math.abs(hyp(cx - b.x, cz - b.z) - 13) * 0.05; if (s > best) { best = s; bx = cx; bz = cz; } }
      x = bx; z = bz;
    }
    return { x, z, v: ub > 15 ? 0.6 : 0.42 };
  }

  // ------------------------------------------------------------ goalkeeper
  keeper(T, p, order) {
    const b = this.ball, gx = -L * T.side, live = this.phase === "live";
    if (p.dive) return;
    if (live && b.shot && b.shot.team !== T.i && !b.shot.done) {
      const s = b.shot; s.react = s.react ?? 0.36 + 0.05 * this.r.n() - 0.19 * p.a.gkRef + 0.16 * (clamp(s.head ? s.p.a.hea : s.p.a.fin, 0.1, 1.15) - USUAL) + /* a good striker does not show where it goes */  (s.set === "Penalty" ? 0.17 + this.r() * 0.2 : 0); if (this.t - s.t0 < s.react) { this.steer(p, p.x, p.z, 0, b); return; }
      const dir = Math.sign(gx), tHit = b.vx * dir > 1 ? (p.x + 0.25 * -dir - b.x) / b.vx : 9; // when the ball passes the keeper
      if (tHit > 0 && tHit < 1.3) {
        const k = 1 - DRAG * hyp(b.vx, b.vz) * tHit * 0.5, zHit = b.z + b.vz * k * tHit + 0.5 * b.spin * b.vx * tHit * tHit, yHit = Math.max(BR, b.y + b.vy * tHit - 0.5 * GRAV * tHit * tHit), dz = zHit - p.z, need = Math.abs(dz) - 0.35;
        const err = (this.r() - 0.5) * 0.5 * (1.1 - p.a.gkPos); s.err = s.err ?? err;
        if (Math.abs(zHit) < GW + 0.3 && yHit < GH + 0.25) { const go = need / (3.4 + 1.6 * p.a.gkDiv) + 0.08; if (need < 0.15) { this.steer(p, p.x, zHit, 1, b); if (tHit < 0.35) p.dive = { side: Math.sign(dz) || 1, t: 0, dz: dz + s.err, h: yHit, flat: true, T: 0.2 }; return; } if (tHit <= go + 0.06) { p.dive = { side: Math.sign(dz) * 1, t: 0, dz: clamp(dz + s.err, -3.1, 3.1), h: clamp(yHit, 0.1, 2.5), T: clamp(tHit, 0.18, 0.62) }; this.emit("dive", { p }); return; } this.steer(p, p.x, p.z + Math.sign(dz) * 1.2, 0.8, b); return; }
      }
    }
    // claim loose balls and through balls inside the box
    if (live && !b.owner && !b.shot && order[0] && Math.abs(gx - b.x) < 26 + 26 * p.sweep) { const me = order.find((o) => o.p === p), riv = this.reachTeam(1 - T.i); if (me && Math.abs(me.r.x - gx) < 15.5 + 12 * p.sweep && Math.abs(me.r.z) < 19 && me.r.t < riv - 0.14 + 0.5 * p.sweep && (me.r.t < (order.find((o) => o.p !== p)?.r.t ?? 9) + 0.1 + 0.4 * p.sweep || me.r.y > 1.2)) { this.steer(p, me.r.x, me.r.z, 1, b); return; } }
    // a man through on goal with nobody between: the brave keepers sprint out and dive at his feet, the others wait on their line
    const run = live && b.owner && b.owner.team !== T.i && !b.owner.act ? b.owner : null; if (run) { const dg = hyp(b.x - gx, b.z), alone = Math.abs(b.z) < 20 && !T.players.some((q) => q !== p && !q.gk && hyp(q.x - gx, q.z) < dg - 0.5 && Math.abs(q.z - b.z * 0.6) < 9) && this.pressure(run, 2.5) < 0.2; if (alone && dg < 14 + 20 * p.sweep && dg > 5) { const h = clamp(hyp(p.x - b.x, p.z - b.z) / 9, 0.1, 0.6), tx = b.x + run.vx * h, tz = b.z + run.vz * h; if (hyp(tx - gx, tz) < 5 + 22 * p.sweep) { this.steer(p, tx, tz, 1, b); return; } } }
    // position on the line between ball and goal, narrowing the angle as the ball gets closer
    const d = hyp(b.x - gx, b.z), out = clamp(1.0 + 3.4 * p.sweep * clamp((d - 14) / 10, 0, 1) + (d < 28 ? (28 - d) * 0.16 : (d - 28) * (0.08 + 0.2 * p.sweep)), 0.9, d < 28 ? 4.6 + 2 * p.sweep : 7 + 14 * p.sweep), one = live && b.owner && b.owner.team !== T.i && d < 15 + 8 * p.sweep && this.pressure(b.owner, 3.5) < 0.12 ? 1 : 0;
    const o = Math.min(out + one * (1.8 + 7 * p.sweep), d - (one ? 1 : 2.2)), x = gx + ((b.x - gx) / d) * Math.max(o, 0.6), z = clamp((b.z / d) * Math.max(o, 0.6) * 1.08, -4.6, 4.6); this.steer(p, x, z, one ? 1 : d < 30 ? 0.7 : 0.35, b);
  }
  reachTeam(i) { let m = 9; for (const p of this.teams[i].players) if (!p.gk) m = Math.min(m, this.reach(p, 1.2).t); return m; }

  // ------------------------------------------------------------ the player on the ball
  laneCount(p, T) { let n = 0; for (const q of this.opp(T).players) if (!q.gk && (q.x - p.x) * T.side > 0 && segDist(q.x, q.z, p.x, p.z, L * T.side, clamp(p.z, -2.5, 2.5)) < 1.4) n++; return Math.min(n, 3); }
  pressure(p, R = 4) { let s = 0; for (const q of this.teams[1 - p.team].players) { const d = hyp(q.x - p.x, q.z - p.z); if (d < R) s += (1 - d / R) ** 1.3 * (q.stun > 0 ? 0.3 : 1); } return Math.min(1, s); }
  footFor(p, dir) { const rel = angDiff(dir, p.yaw), wantLeft = rel > 0 ? 1 : 0, strong = p.foot === "L" ? "L" : "R"; const natural = Math.abs(rel) < 0.35 ? strong : wantLeft ? "R" : "L"; const weak = natural !== strong, wf = (p.wf || 3) / 5; return weak && wf < 0.75 && Math.abs(rel) < 1.1 ? { foot: strong, pen: 0.12 } : { foot: natural, pen: weak ? (1 - wf) * 0.75 : 0 }; }
  ownerBrain(p) {
    const T = this.teams[p.team], b = this.ball, S = T.style, u = this.U(T, p.x), w = p.z * T.side; p.hold = (p.hold || 0) + DT; this.judgeDuel(p);
    if (p.act) { this.steer(p, p.x + p.vx * 0.3, p.z + p.vz * 0.3, 0.5, p.act.look); return; }
    if (p.turnTo) { // on the way round: small steps in a curve, then the pass, if it is still on
      const Q = p.turnTo, o = Q.o, tx = o.to ? o.to.x + o.to.vx * 0.4 : o.tx, tz = o.to ? o.to.z + o.to.vz * 0.4 : o.tz, dir = Math.atan2(tz - p.z, tx - p.x), k = p.yaw + clamp(angDiff(dir, p.yaw), -1.1, 1.1); Q.t += DT; this.steer(p, p.x + Math.cos(k) * 3, p.z + Math.sin(k) * 3, 0.3, { x: tx, z: tz });
      if (Math.abs(angDiff(dir, p.yaw)) < 1.15 || Q.t > 0.9) { const d = hyp(tx - p.x, tz - p.z), mine = this.control?.player === p; if (mine || o.air || this.passRisk(p, tx, tz, this.opp(T), groundV0(d, arrive(d)), d, 0) > 0.45) this.pass(p, T, o.type === "pass" ? { ...o, tx, tz, d, v0: groundV0(d, arrive(d)) } : o); p.turnTo = null; } return;
    }
    if (this.control && this.control.player === p) { this.userMove(p); return; }
    if (p.gk) { this.steer(p, clamp(p.x + T.side * 2, -L + 1.5, L - 1.5), p.z, p.hold < 0.8 ? 0.3 : 0, { x: 0, z: p.z }); const near = !p.hands && this.pressure(p, 10) > 0.2; if (!p.dive && p.hold > (p.hands ? 1.1 : near ? 0.15 : 0.7)) { if (near && this.pressure(p, 6) > 0.3) this.clear(p, T); else this.choosePass(p, T, true); } return; }
    if (p.move) { this.steer(p, p.x + Math.cos(p.move.dir) * 5, p.z + Math.sin(p.move.dir) * 5, 1, null); return; }
    p.think -= DT; const press = this.pressure(p);
    if (p.think <= 0) {
      p.think = 0.11 + 0.13 * (1 - p.a.rea) + (1 - S.tempo) * 0.1; const o = this.options(p, T, press); p.plan = o; const minHold = 0.12 + 0.2 * (1 - p.a.ctl);
      if (o.shot > 0.2 && o.shot > o.pass.v && o.shot > o.drib.v) { this.shoot(p, T, press); return; } // a good chance is taken first time
      if (p.hold > minHold) {
        if (o.shot > o.pass.v && o.shot > o.drib.v) { this.shoot(p, T, press); return; }
        if (o.pass.v > o.drib.v && o.pass.to && (o.pass.ok > 0.4 - 0.08 * p.hold || u > 0)) { this.pass(p, T, o.pass); return; }
        if (press > 0.45 && u < -18 + p.hold * 3 && o.drib.v < 0 && o.pass.v < 0) { this.clear(p, T); return; }
      }
      p.dx = o.drib.x; p.dz = o.drib.z; p.space = o.drib.far || 0;
      const q = this.t > p.moveCd && this.blocker(p, p.dx, p.dz); if (q && this.r() < 0.12 + 0.5 * p.a.dri * p.a.dri) { this.takeOn(p, q); return; }
    }
    const x = p.dx ?? L * T.side, z = p.dz ?? p.z; this.steer(p, x, z, p.space >= 8 || press > 0.25 || u > 5 ? 1 : p.space > 4 ? 0.88 : 0.6, null); // grass in front of him: run into it
  }
  blocker(p, x, z) { const an = Math.atan2(z - p.z, x - p.x); let best = null, bd = 2.7; for (const q of this.teams[1 - p.team].players) { const d = hyp(q.x - p.x, q.z - p.z); if (d < bd && d > 0.8 && q.stun <= 0 && Math.abs(angDiff(Math.atan2(q.z - p.z, q.x - p.x), an)) < 0.8) { bd = d; best = q; } } return best; }
  /** a dribbling move: shift the ball to one side at speed; the defender needs a moment to read it */
  takeOn(p, q, dir) {
    const to = Math.atan2(q.z - p.z, q.x - p.x); if (dir === undefined) { const T = this.teams[p.team], room = (s) => { const x = p.x + Math.cos(to + s) * 5, z = p.z + Math.sin(to + s) * 5; let m = Math.min(6, W - Math.abs(z)); for (const o of this.opp(T).players) if (o !== q) m = Math.min(m, hyp(o.x - x, o.z - z)); return m - Math.abs(angDiff(to + s, Math.atan2(-z * 0.5, L * T.side - x))) * 1.2; }; dir = to + (room(0.95) > room(-0.95) ? 0.95 : -0.95); }
    p.move = { t: 0, dir }; p.moveCd = this.t + 1.6; q.lag = Math.max(0, 0.1 + 0.3 * p.a.dri + 0.12 * p.a.agi - 0.2 * q.a.rea); p.st.drbA++; p.duel = { q, t: this.t + 1 }; this.outbox.push({ type: "act", p, kind: "feint", c: 0.1 });
  }
  judgeDuel(p) { const D = p.duel; if (!D || this.t < D.t) return; p.duel = null; const T = this.teams[p.team]; if (this.U(T, p.x) > this.U(T, D.q.x) - 0.4 || hyp(p.x - D.q.x, p.z - D.q.z) > 3) this.wonDuel(p, D.q); }
  wonDuel(p, q) { p.st.dribbles++; p.st.duA++; p.st.duW++; q.st.duA++; q.st.past++; }
  options(p, T, press) {
    const O = this.opp(T), u = this.U(T, p.x), w = p.z * T.side, a = p.a, noise = 0.008 * (1.25 - a.vis), S = T.style;
    // --- shot
    const { d, ang } = shotGeometry(u, w); let shot = -9; // his own feeling for the chance is a bit harsher from far out than the measured xG, so he does not shoot from everywhere
    if (d < 30 && u < L - 0.5) { let block = 0; for (const q of O.players) if (!q.gk) { const s = segDist(q.x, q.z, p.x, p.z, L * T.side, clamp(p.z, -2, 2)); if (s < 0.9 && (q.x - p.x) * T.side > 0) block += 0.35; } const f = this.footFor(p, Math.atan2(L * T.side - p.x, -p.z)), skill = d > 18 ? a.lng * 0.75 + a.fin * 0.25 : a.fin; shot = clamp(sig(2.21 - 1.483 * Math.log(d) + 1.243 * ang - 0.57 * press - 0.12 * this.laneCount(p, T)), 0.005, 0.95) * (0.45 + 0.85 * skill) * (1 - Math.min(block, 0.75)) * (1 - f.pen * 0.5) * lerp(1.6, K.sh, clamp((d - 9) / 13, 0, 1)) * (1 - 0.7 * clamp((Math.abs(angDiff(Math.atan2(-p.z, L * T.side - p.x), p.yaw)) - 1.1) / 1.2, 0, 1)) + (d < 11 && ang > 0.5 ? 0.1 : 0) + (this.r.n() * noise); }
    // --- pass
    const pass = this.bestPass(p, T, press, noise);
    // --- carry the ball
    // every direction is followed until an opponent could get there first; long free runs are worth more, so a player with grass ahead of him takes it
    let drib = { v: -1 }; const base = Math.atan2(p.vz, p.vx), v0 = hyp(p.vx, p.vz), sp = p.vmax * 0.84, g = Math.atan2(-p.z * 0.35, L * T.side - p.x), loss = 0.012 + threat(-u, p.z) * 0.7;
    for (let i = 0; i < 9; i++) {
      const an = g + (i - 4) * 0.55, turn = v0 > 3 ? Math.abs(angDiff(an, base)) * 0.0022 : 0; let keep = 1;
      for (const s of [4.5, 9, 15]) {
        const cx = p.x + Math.cos(an) * s, cz = p.z + Math.sin(an) * s; if (Math.abs(cx) > L - 1 || Math.abs(cz) > W - 1.5) break; const tm = s / sp + 0.1;
        for (const q of O.players) { if (q.gk && u < 25) continue; const m = Math.max(0, hyp(q.x + q.vx * 0.25 - cx, q.z + q.vz * 0.25 - cz) - 1.1) / (q.vmax * 0.85) + 0.15 + Math.max(0, q.stun) - tm; if (m < 0.9) keep *= 1 - 0.6 * sig(1.2 - m * 4.5) * (1.16 - 0.62 * a.dri - 0.18 * a.pac + 0.16 * q.a.tck); }
        const val = keep * (threat(this.U(T, cx), cz) * 1.08 + K.dr * s * Math.cos(an - g)) - (1 - keep) * loss - turn - Math.max(0, Math.abs(cz) - 25) * 0.0005 + this.r.n() * noise * 0.4 + (S.direct - 0.5) * 0.002;
        if (val > drib.v) drib = { v: val, x: p.x + Math.cos(an) * Math.max(s, 6), z: clamp(p.z + Math.sin(an) * Math.max(s, 6), 1.5 - W, W - 1.5), keep, far: keep > 0.75 ? s : 0 };
      }
    }
    if (p.hold > 2 && !(drib.far >= 8 && drib.keep > 0.75)) drib.v -= 0.006 * (p.hold - 2);
    return { shot, pass, drib };
  }
  passRisk(from, tx, tz, O, v0, d, air) { // probability that nobody cuts the ball out
    let ok = 1; for (const q of O.players) { let m = 9; for (let i = 1; i <= 5; i++) { const f = i / 5; if (air && f < 0.75) continue; const x = lerp(from.x, tx, f), z = lerp(from.z, tz, f), tb = air ? air * f : groundTime(v0, d * f), tq = Math.max(0, hyp(q.x + q.vx * 0.25 - x, q.z + q.vz * 0.25 - z) - 0.75) / (q.vmax * 0.8) + K.rx; m = Math.min(m, tq - tb); } ok *= sig((m + 0.05) * 5.5 + 1.5); } return ok;
  }
  bestPass(p, T, press, noise, gk) {
    const O = this.opp(T), a = p.a, S = T.style, best = { v: -1, to: null }, u = this.U(T, p.x);
    for (const q of T.players) {
      if (q === p || (q.gk && (u > K.gku || this.pressure(q, 9) > 0.2))) continue; const uq = this.U(T, q.x); if (uq > T.offside + 0.1 && uq > u) continue;
      const lead = [0.35, q.run > 0 || (q.tier > 0.45 && uq > 0) ? 1.25 : 0];
      for (let m = 0; m < 3; m++) { // to feet, into space, lofted
        let tx, tz, air = 0, type = "pass"; const dist0 = hyp(q.x - p.x, q.z - p.z); if (dist0 < 4 || dist0 > 62) continue;
        if (m === 0) { const t = dist0 / 20; tx = q.x + q.vx * t * 0.8; tz = q.z + q.vz * t * 0.8; }
        else if (m === 1) { if (!lead[1]) continue; const s = 7 + q.a.pac * 6; tx = q.x + T.side * s; tz = q.z * 0.9 + q.vz * 0.7; type = "through"; }
        else { if (dist0 < 20) continue; const wide = Math.abs(p.z) > 15 && u > 24 && Math.abs(q.z) < 11 && uq > 34; type = wide ? "cross" : "long"; tx = q.x + q.vx * 0.9; tz = q.z + q.vz * 0.9; if (q.run > 0 && !wide) tx += T.side * 7; }
        if (Math.abs(tx) > L - 1.5 || Math.abs(tz) > W - 1) continue; const d = hyp(tx - p.x, tz - p.z); let v0, tm;
        if (m === 2) { tm = 0.82 + d * 0.023; air = tm; v0 = 0; } else { v0 = groundV0(d, arrive(d, m === 1)); if (v0 > 28) continue; tm = groundTime(v0, d); }
        const own = Math.max(0, hyp(q.x - tx, q.z - tz) - 0.8) / (q.vmax * 0.9), late = sig((tm - own + 0.35) * 5), skill = m === 2 ? (type === "cross" ? a.crs : a.lpa) : a.pas;
        let ok = this.passRisk(p, tx, tz, O, v0, d, air) * late * (1 - (1.02 - skill) * (0.1 + d * 0.011) * (1 + press * 0.8)); if (type === "cross") ok = (0.12 + 0.26 * a.crs) * (0.7 + 0.5 * q.a.hea) * (1 - 0.3 * press); else if (m === 2) ok *= 0.52;
        const ut = this.U(T, tx), gain = (m === 2 ? 0.6 : 1) * K.pr * (ut < u ? K.bk * Math.max(ut - u, -15) : Math.min(ut - u, 25)) + threat(ut, tz) * (type === "cross" ? 2.3 : 1) + (m === 2 ? 0 : 0.0035), open = 1 - 0.35 * this.pressure(q, 3.2), dir = (S.direct - 0.5) * (ut - u) * 0.00022;
        const v = ok * gain * open - (1 - ok) * (K.ls + threat(-ut, tz) * (q.gk ? K.gkl : 0.8)) + dir + this.r.n() * noise + press * 0.004 - clamp((Math.abs(angDiff(Math.atan2(tz - p.z, tx - p.x), p.yaw)) - 1.2) / 1.9, 0, 1) * (0.003 + 0.012 * press); // a pass to where he is not facing takes a turn first
        if (v > best.v) Object.assign(best, { v, to: q, tx, tz, type, d, v0, ok, air });
      }
    }
    return best;
  }
  choosePass(p, T, force) { const o = this.bestPass(p, T, this.pressure(p), 0.004, true); if (o.to) this.pass(p, T, o); else if (force) this.clear(p, T); }
  clear(p, T) { this.pass(p, T, { to: null, tx: p.x + T.side * 38, tz: clamp(p.z * 1.4 + (this.r() - 0.5) * 16, -39, 39), type: "clear", d: 40, air: 1.8 }); }
  startAct(p, kind, tContact, look, fn, foot) { p.act = { kind, t: 0, c: tContact, look, fn, foot, done: false }; this.outbox.push({ type: "act", p, kind, c: tContact, foot }); }

  pass(p, T, o) {
    const b = this.ball, dir = Math.atan2(o.tz - p.z, o.tx - p.x), f = this.footFor(p, dir), hand = p.gk && p.hands && o.d > 6, away = Math.abs(angDiff(dir, p.yaw)), heel = away > 2.4 && o.type === "pass" && o.d < 9 && this.r() < 0.3 * p.a.dri;
    if (away > 1.7 && !heel && !p.hands && !p.turnTo && o.type !== "clear") { p.turnTo = { o, t: 0 }; return; } // the ball comes round with him before he plays it
    p.turnTo = null; b.passTo = o.to;
    this.startAct(p, heel ? "heel" : hand ? (o.air ? "punt" : "throw") : o.air ? "long" : "pass", o.air ? 0.26 : 0.17, { x: o.tx, z: o.tz }, () => {
      const a = p.a, press = this.pressure(p), sk = o.type === "cross" ? a.crs : o.air ? a.lpa : a.pas, err = Math.max(0.008, 0.012 + 0.075 * (1.02 - sk)) * (1 + press * 0.9 + f.pen * 1.6) * (1 - 0.2 * T.edge); let tx = o.tx, tz = o.tz;
      if (o.to) { const t = o.air || groundTime(o.v0, o.d); if (o.type === "pass") { tx = o.to.x + o.to.vx * t * 0.8; tz = o.to.z + o.to.vz * t * 0.8; } }
      const dx = tx - b.x, dz = tz - b.z, d = Math.max(hyp(dx, dz), 1), an = Math.atan2(dz, dx) + this.r.n() * err, pw = 1 + this.r.n() * err * 0.9;
      b.top = b.knuckle = 0; if (o.air) { const spin = (f.foot === "L" ? 1 : -1) * (o.type === "cross" ? 0.05 + 0.1 * a.crv : 0.02), top = o.type === "clear" ? 0 : -0.05, r = solveKick(b.y, d, o.type === "cross" ? 1.6 : 0.6, d / o.air, spin, top, o.air); b.vx = Math.cos(an + r.an) * r.vh * pw; b.vz = Math.sin(an + r.an) * r.vh * pw; b.vy = r.vy * (1 + this.r.n() * err * 0.5); b.spin = spin; b.top = top; } // crosses and long balls are struck with backspin and curl
      else { const v = Math.min(groundV0(d, arrive(d, o.type === "through")), 29) * pw; b.vx = Math.cos(an) * v; b.vz = Math.sin(an) * v; b.vy = 0.15 + v * 0.012; b.spin = 0; }
      this.release(p, o.type === "clear" ? null : o.to); if (o.type !== "clear") { b.passFrom = p; this.logPass(p, T, o, tx, tz, press); } else p.st.clr++;
      this.markOffside(T, p); this.outbox.push({ type: "kick", p, kind: o.type, v: hyp(b.vx, b.vz) });
    }, f.foot);
  }
  /** bookkeeping: x,z and tx,tz are in the attacking frame of the passing team, so every pass map reads left to right */
  logPass(p, T, o, tx, tz, press) {
    const s = T.side, st = p.st, i = { p, team: T.i, x: p.x * s, z: p.z * s, tx: tx * s, tz: tz * s, type: o.type, est: o.ok, d: o.d, press, ok: 0, min: this.minute }, far = o.air && o.type !== "cross" && o.d > 25;
    st.pass++; T.stats.pass++; if (i.x < 10.5) T.stats.buildP++; if (i.tx - i.x > 1) { st.fwd++; i.fwd = 1; } if (o.type === "cross") st.crossA++; if (o.type === "through") st.thrA++; if (far) { st.longA++; i.far = 1; } this.ball.passInfo = i; this.passes.push(i);
  }
  completed(q) { // the pass that was on its way has reached team-mate q
    const b = this.ball, f = b.passFrom, i = b.passInfo, T = this.teams[q.team], st = f.st; b.recvAge = 0; if (!i || i.ok) return; st.passOk++; T.stats.passOk++; const u = q.x * T.side, w = q.z * T.side; i.ok = 1; i.to = q; i.tx = u; i.tz = w;
    if (i.fwd) st.fwdOk++; if (i.type === "cross") st.crossOk++; if (i.type === "through") st.thrOk++; if (i.far) st.longOk++; if (u > 17.5 && i.x <= 17.5) st.f3++; if (inBox(u, w) && !inBox(i.x, i.z)) st.boxP++; if (u > -10.5 && (goalDist(i.x, i.z) - goalDist(u, w) > 9.1 || (inBox(u, w) && !inBox(i.x, i.z)))) { st.prog++; i.prog = 1; }
  }
  endCarry(p) { const T = this.teams[p.team], s = T.side, d = hyp(p.x - p.cx, p.z - p.cz); if (d < 3) return; const st = p.st, u = p.x * s, w = p.z * s; st.carry++; st.carryD += d; if (u > -10.5 && goalDist(p.cx * s, p.cz * s) - goalDist(u, w) > 9.1) st.progC++; }
  defAct(p, key, x = p.x, z = p.z) { const T = this.teams[p.team]; p.st[key]++; p.st.def.push([key, x * T.side, z * T.side]); if (x * T.side > -10.5) T.stats.highD++; } // tackles, interceptions, blocks, fouls: with the place, for the map and for the pressing number
  release(p, target) { const b = this.ball; b.spot = false; if (b.y < 1.2) this.mark(p, 0, p.hands && p.act?.kind !== "punt" ? "hands" : "foot"); if (b.owner) { this.endCarry(b.owner); b.owner.duel = b.owner.move = null; } if (b.owner) { b.owner.hold = 0; b.owner.hands = false; } b.owner = null; b.last = p; b.target = target; b.kickAge = 0; b.shot = null; p.cool = 0.35; p.hold = 0; p.think = 0.1; }
  markOffside(T, p) { const line = Math.max(T.offside, 0) + 0.25; this.off = this.phase === "live" && !this.noOffside ? new Set(T.players.filter((q) => q !== p && this.U(T, q.x) > line)) : null; this.noOffside = false; }

  shoot(p, T, press, power, aim) {
    const b = this.ball, a = p.a, u = this.U(T, p.x), w = p.z * T.side, { d } = shotGeometry(u, w), xg = xgOf(u, w, 0, press, this.laneCount(p, T)), gx = L * T.side, K = this.opp(T).players.find((q) => q.gk);
    const f = this.footFor(p, Math.atan2(-p.z, gx - p.x)), far = Math.sign(-(K ? K.z : 0) || (this.r() - 0.5)), corner = this.r() < 0.72 ? far : -far;
    const eye = clamp(d > 18 ? a.lng * 0.6 + a.fin * 0.4 : a.fin, 0.1, 1.15), tz = corner * GW * (0.36 + 0.42 * eye + 0.14 * this.r()), low = this.r() < 0.62, ty = low ? 0.2 + this.r() * 0.3 : 1.2 + 0.5 * eye + this.r() * 0.45; // a real finisher goes for the corner, the others are glad to hit the target
    const how = aim?.how || (d > 9 && d < 21 && press < 0.5 && this.r() < a.crv * 0.55 ? "finesse" : "power"); // placed with the inside of the foot, or struck through the ball
    this.startAct(p, "shot", 0.3, { x: gx, z: aim?.tz ?? tz }, () => this.strike(p, T, { tz: aim?.tz ?? tz, ty: aim?.ty ?? ty, xg, press: this.pressure(p), pen: f.pen, d, power: power ?? 0.62 + 0.38 * this.r(), how, foot: f.foot }), f.foot); p.act.how = how; p.act.high = (aim?.ty ?? ty) > 0.9;
  }
  strike(p, T, s) {
    const b = this.ball, a = p.a, gx = L * T.side, skill = s.head ? a.hea : s.d > 18 ? a.lng * 0.65 + a.fin * 0.35 : a.fin, fin = clamp(skill * 0.9 + a.com * 0.1, 0.1, 1.14);
    const dx = gx - b.x, dz = s.tz - b.z, d = hyp(dx, dz), v = s.head ? 11 + 6 * a.hea + 3 * a.str : (18.5 + 13 * a.shp * s.power) * (s.d < 9 ? 0.86 : 1) * (s.how === "finesse" ? 0.84 : 1), sg = Math.max(0.04, 0.046 + 0.142 * (1.12 - fin)) * (1 + 0.65 * s.press + 0.9 * s.pen) * (s.head ? 1.3 : lerp(0.74, 1.42, clamp((s.d - 8) / 16, 0, 1))) * (s.fk ? 0.8 : 1) * (s.how === "finesse" ? 0.9 : 1) * Math.exp(-0.3 * T.edge);
    const curl = s.head ? 0 : s.fk && s.set !== "Penalty" ? 0.1 + 0.12 * a.crv : s.how === "finesse" ? 0.08 + 0.12 * a.crv : 0.015, spin = (s.foot === "L" ? 1 : -1) * curl, top = s.fk && s.set !== "Penalty" ? 0.09 : s.how === "power" && s.d > 17 ? 0.05 : 0, r = solveKick(b.y, d, s.ty, v, spin, top), an = Math.atan2(dz, dx) + r.an + this.r.n() * sg;
    b.vx = Math.cos(an) * v; b.vz = Math.sin(an) * v; b.vy = r.vy + this.r.n() * sg * v * 0.72; b.spin = spin; b.top = top; b.knuckle = s.how === "power" && s.d > 20 && this.r() < a.shp * 0.5 ? 1.5 + this.r() * 2 : 0; b.kph = this.r() * 6.28;
    this.release(p, null); const e = { t0: this.t, team: T.i, p, xg: s.xg, u: this.U(T, p.x), w: p.z * T.side, min: this.minute, res: "off", head: !!s.head, press: s.press, lane: this.laneCount(p, T), set: s.set || null, half: this.half };
    b.shot = e; e.how = s.head ? "header" : s.how || "power"; e.v = v; this.shots.push(e); p.st.shots++; p.st.xg += s.xg; if (s.head) p.st.headS++; if (s.xg >= 0.3) p.st.big++; T.stats.shots++; T.stats.xg += s.xg; if (b.passFrom && b.passFrom.team === T.i && b.passFrom !== p && b.recvAge < 6) { e.assist = b.passFrom; b.passFrom.st.key++; b.passFrom.st.xa += s.xg; if (b.passInfo) b.passInfo.key = 1; }
    this.emit("shot", { p, team: T.i, xg: s.xg, d: s.d, shot: e }); this.outbox.push({ type: "kick", p, kind: "shot", v });
  }

  // ------------------------------------------------------------ human control
  /** human control. c: {player, x, z (stick), sprint, contain, second, win, shot:{power,how}, kick:{kind,power}, tackle, slide, skill, aim (the team-mate a pass would go to)} */
  userMove(p) {
    const c = this.control, T = this.teams[p.team], b = this.ball, m = hyp(c.x, c.z), own = b.owner === p, sp = c.sprint ? 1 : 0.66, wants = c.shot || c.kick; if (p.act) return;
    c.aim = own || b.target === p ? this.pickPass(p, T, c.held === "through" ? "through" : c.held === "lob" ? "long" : "pass", c.heldPower) : null;
    if (own) {
      if (c.shot) { const s = c.shot; c.shot = null; this.userShot(p, T, s); return; }
      if (c.kick) { const k = c.kick; c.kick = null; if (this.userPass(p, T, k)) return; }
      if (c.skill) { c.skill = false; if (this.t > p.moveCd) { const near = this.teams[1 - p.team].players.reduce((a, q) => (hyp(q.x - p.x, q.z - p.z) < hyp(a.x - p.x, a.z - p.z) ? q : a)), dir = m > 0.2 ? Math.atan2(c.z, c.x) : undefined; if (hyp(near.x - p.x, near.z - p.z) < 4.5) this.takeOn(p, near, dir); else { p.move = { t: 0, dir: dir ?? p.yaw }; p.moveCd = this.t + 1.2; } } }
      if (p.move) { this.steer(p, p.x + Math.cos(p.move.dir) * 5, p.z + Math.sin(p.move.dir) * 5, 1, null); return; }
    } else {
      if (wants && ((b.owner && b.owner.team !== p.team) || (b.target !== p && !(this.reach(p, 1.8).t < 0.8)))) c.shot = c.kick = null; // otherwise the button is remembered and played first time when the ball arrives
      if (c.tackle) { c.tackle = false; this.startTackle(p); } if (c.slide) { c.slide = false; this.startSlide(p, hyp(b.x - p.x, b.z - p.z) < 4 ? b : null); } c.skill = false;
    }
    if (own) c.tackle = c.slide = false;
    const foe = b.owner && b.owner.team !== p.team ? b.owner : null, d = hyp(b.x - p.x, b.z - p.z);
    if (foe && d < 2.2 && p.prS !== b.spell) { p.prS = b.spell; p.prT = this.t; p.st.press++; }
    if (foe && c.contain) { p.lag = 0; const hold = d > 2.4 ? 2 : 1.45; this.engage(T, p, foe, this.U(T, b.x), hold); return; } // stay in front of him, no tackle until the player presses it
    if (!own && c.win && b.last !== p) { if (foe) this.engage(T, p, foe, this.U(T, b.x), foe.gk ? 3 : -1); else { const r = this.reach(p, 1.9); this.fetch(p, r); } return; } // one key: go to the ball and take it
    if (!own && b.target === p && !b.owner && (m < 0.2 || b.kickAge < 0.8)) { const r = this.reach(p, 1.9); this.fetch(p, r); return; } // the receiver goes to meet the pass
    if (m > 0.15) { const face = own || hyp(p.vx, p.vz) > 4.2 ? null : b; let x = c.x / m, z = c.z / m; if (foe && c.sprint && d > 1.2 && d < 7) { const an = Math.atan2(b.z + foe.vz * 0.3 - p.z, b.x + foe.vx * 0.3 - p.x), a = Math.atan2(z, x), k = angDiff(an, a); if (Math.abs(k) < 0.6) { x = Math.cos(a + k * 0.5); z = Math.sin(a + k * 0.5); } } this.steer(p, p.x + x * 6, p.z + z * 6, sp * Math.min(1, m), face); } // a small pull towards the ball when chasing it
    else if (own && this.pressure(p, 3) > 0.25) { const q = this.teams[1 - p.team].players.reduce((a, o) => (hyp(o.x - p.x, o.z - p.z) < hyp(a.x - p.x, a.z - p.z) ? o : a)); this.steer(p, p.x + (p.x - q.x) * 0.4, p.z + (p.z - q.z) * 0.4, 0.35, { x: p.x * 2 - q.x, z: p.z * 2 - q.z }); } // standing still under pressure: turn the back and shield the ball
    else this.steer(p, p.x, p.z, 0, own ? null : b);
  }
  /** which team-mate the stick is pointing at; holding the button longer looks further away */
  pickPass(p, T, mode, power = 0) {
    const c = this.control, m = hyp(c.x, c.z), dir = m > 0.2 ? Math.atan2(c.z, c.x) : p.yaw, want = mode === "long" ? 24 + 26 * power : mode === "through" ? 14 + 18 * power : 9 + 26 * power, max = mode === "long" ? 62 : 44; let best = null, bs = -9;
    for (const q of T.players) { if (q === p) continue; const d = hyp(q.x - p.x, q.z - p.z), da = Math.abs(angDiff(Math.atan2(q.z - p.z, q.x - p.x), dir)); if (d < 3 || d > max || da > 1.3) continue; const s = 1.6 - da * 2.1 - Math.abs(d - want) * 0.024 - (q.gk ? 0.8 : 0) + (mode === "through" && q.run > 0 ? 0.25 : 0); if (s > bs) { bs = s; best = q; } }
    return best;
  }
  userPass(p, T, k) {
    const c = this.control, mode = k.kind, q = k.to || this.pickPass(p, T, mode === "lob" ? "long" : mode, k.power), m = hyp(c.x, c.z); if (!q) return false; let tx, tz, type = mode === "lob" ? "long" : mode;
    if (type === "through") { const dir = m > 0.2 ? Math.atan2(c.z, c.x) : Math.atan2(0, T.side), s = 6 + 7 * k.power + 2 * q.a.pac; tx = q.x + q.vx * 0.4 + (Math.cos(dir) * 0.35 + T.side * 0.65) * s; tz = q.z + q.vz * 0.4 + Math.sin(dir) * 0.5 * s; q.run = Math.max(q.run, 1.6); q.runW = tz * T.side; }
    else { const t = hyp(q.x - p.x, q.z - p.z) / 20; tx = q.x + q.vx * t * 0.8; tz = q.z + q.vz * t * 0.8; if (type === "long" && this.U(T, p.x) > 22 && Math.abs(p.z) > 13) { type = "cross"; tx = q.x + q.vx * 0.6; } }
    tx = clamp(tx, -L + 1, L - 1); tz = clamp(tz, -W + 1, W - 1); const d = hyp(tx - p.x, tz - p.z), air = type === "long" ? 0.82 + d * 0.023 : type === "cross" ? 0.72 + d * 0.02 : 0; this.pass(p, T, { to: q, tx, tz, d, v0: groundV0(d, arrive(d, type === "through")), type, air }); if (!q.gk) c.player = q; return true;
  }
  /** power decides pace and height (too much sails over), the stick picks the side of the goal */
  shotAim(p, T, s) { const c = this.control, sz = hyp(c.x, c.z) > 0.2 ? clamp(c.z / hyp(c.x, c.z), -1, 1) : 0, K = this.opp(T).players.find((q) => q.gk), side = Math.abs(sz) > 0.15 ? Math.sign(sz) : Math.sign(-K.z) || 1, pw = clamp(s.power, 0.1, 1); return { tz: side * GW * (0.38 + 0.18 * Math.abs(sz) + 0.32 * clamp(p.a.fin, 0.1, 1.15)), ty: s.how === "low" ? 0.25 : 0.3 + pw * pw * 2.15, how: s.how === "finesse" ? "finesse" : "power" }; }
  userShot(p, T, s) { this.shoot(p, T, this.pressure(p), 0.3 + clamp(s.power, 0.1, 1) * 0.75, this.shotAim(p, T, s)); }
  switchPlayer(auto) { // the best man to deal with the ball next: whoever gets to it (or to the carrier) first
    const c = this.control, b = this.ball; if (!c) return; const T = this.teams[c.team], o = b.owner && b.owner.team !== T.i ? b.owner : null, ub = this.U(T, b.x), f = (p) => (o ? this.cut(p, o) + (this.U(T, p.x) > ub + 1 ? 0.7 : 0) : this.reach(p, 1.9).t), P = T.players.filter((p) => !p.gk && (auto || p !== c.player)).map((p) => [f(p), p]).sort((a, d) => a[0] - d[0]); c.player = P[0][1];
  }
  startSlide(p, at) { if (p.stun > 0 || p.act || p.slide || p.tk) return; const an = at ? Math.atan2(at.z + (at.vz || 0) * 0.25 - p.z, at.x + (at.vx || 0) * 0.25 - p.x) : p.yaw, v = Math.max(5.5, hyp(p.vx, p.vz)); p.yaw = an; p.slide = { t: 0, vx: Math.cos(an) * v, vz: Math.sin(an) * v, hit: false }; p.stun = 1.15; this.outbox.push({ type: "act", p, kind: "slide", c: 0 }); }

  // ------------------------------------------------------------ movement
  steer(p, x, z, v, look) { p.tx = x; p.tz = z; p.want = v; p.look = look === undefined ? null : look; }
  integrate(p) {
    p.cool -= DT; if (p.stun > 0) p.stun -= DT; else p.down = false; const b = this.ball, own = b.owner === p, a = p.a;
    if (p.act) { const A = p.act; A.t += DT; if (!A.done && A.t >= A.c) { A.done = true; if (own || A.free) A.fn(); } if (A.t > A.c + 0.28 || (A.done && A.t > A.c + 0.16)) p.act = null; if (!A.done && !own && !A.free) p.act = null; }
    let ax, az; const v = hyp(p.vx, p.vz);
    if (p.dive) { this.moveDive(p); }
    else if (p.slide) { const S = p.slide; S.t += DT; if (!S.hit && S.t < 0.7 && b.owner && b.owner.team !== p.team && hyp(b.x - p.x, b.z - p.z) < 1.25) { S.hit = true; this.resolveTackle(p, true); } else if (!S.hit && S.t >= 0.7) { S.hit = true; p.st.tkA++; } const k = Math.max(0, 1 - S.t / 0.75); p.vx = S.vx * k; p.vz = S.vz * k; if (S.t > 1.1) p.slide = null; }
    else {
      const dx = p.tx - p.x, dz = p.tz - p.z, d = hyp(dx, dz), tired = 0.9 + 0.1 * p.sta, top = p.vmax * tired * (own ? (0.8 + 0.1 * a.dri) * (1 - this.shoulder(p)) : 1) * (p.stun > 0 ? 0.35 : 1); // nobody runs as fast with the ball as without it, and a defender leaning on him costs speed too
      let want = p.want >= 0.99 ? top : p.want <= 0 ? 0 : lerp(1.3, top, p.want ** 1.25); const am = p.amax * (1 - 0.45 * Math.min(1, v / p.vmax)) * (p.move ? 1.5 : 1); if (d < 0.12 || p.down) want = 0; if (p.want < 0.99 || !own) want = Math.min(want, Math.sqrt(2 * 4.2 * d) + 0.15);
      const wx = d > 1e-3 ? (dx / d) * want : 0, wz = d > 1e-3 ? (dz / d) * want : 0; ax = wx - p.vx; az = wz - p.vz; const al = hyp(ax, az), lim = am * (want < v ? 1.35 : 1) * DT; if (al > lim) { ax *= lim / al; az *= lim / al; } p.vx += ax; p.vz += az;
    }
    if (p.tk) { const K = p.tk; K.t += DT; const dx = b.x - p.x, dz = b.z - p.z, d = hyp(dx, dz) || 1, sp = clamp(d * 5, 2.5, 6); if (!K.hit) { p.vx += ((dx / d) * sp + b.vx * 0.35 - p.vx) * 0.3; p.vz += ((dz / d) * sp + b.vz * 0.35 - p.vz) * 0.3; if (K.t >= 0.2) { K.hit = true; this.resolveTackle(p, false); } } else { p.vx *= 0.9; p.vz *= 0.9; if (K.t > 0.52) p.tk = null; } }
    if (p.move && ((p.move.t += DT) > 0.42 || !own)) p.move = null;
    p.x += p.vx * DT; p.z += p.vz * DT; const nv = hyp(p.vx, p.vz), st = p.st; p.acc = (nv - v) / DT; st.dist += nv * DT; if (nv > st.top && !p.tk && !p.slide && !p.dive) st.top = Math.min(nv, p.vmax); if (nv > 7) { st.sprD += nv * DT; if (!p.fast) { p.fast = true; st.spr++; } } else { if (nv > 5.5) st.hsr += nv * DT; if (nv < 6.2) p.fast = false; }
    p.ph += (nv * DT) / cycleLength(nv, clamp((Math.abs(angDiff(mv0(p), p.yaw)) - 0.85) * 2.5, 0, 1)); if (p.ph > 1) p.ph -= 1; // where he is in his running stride: the drawing uses the same number, so the ball is touched when a foot is there to touch it
    p.sta = clamp(p.sta - (nv > 5.5 ? 1 : nv > 3 ? 0.35 : -0.05) * DT * (0.0052 - 0.0034 * a.sta) * (360 / this.playTime), 0.25, 1);
    let face = null; if (p.act && p.act.look) face = p.act.look; else if (p.turnTo) face = p.look; else if (p.look && (nv < 4.4 || p.gk)) face = p.look; const mv = Math.atan2(p.vz, p.vx); let ty = p.yaw; if (face) ty = Math.atan2(face.z - p.z, face.x - p.x); else if (nv > 0.5) ty = mv;
    if (p.slide) ty = p.yaw; if (p.dive) ty = p.dive.yaw ?? (p.dive.yaw = Math.atan2(b.z - p.z, b.x - p.x) * 0.3 + (p.x > 0 ? Math.PI : 0) * 0.7 || p.yaw); if (p.dive) ty = p.x > 0 ? Math.PI : 0;
    let rate = (6 + 5 * a.agi) * (own ? 0.9 : 1) * DT; if (p.act?.foot) { const e = angDiff(ty, p.yaw); ty = p.act.done || Math.abs(e) < 0.45 ? p.yaw : ty - Math.sign(e) * 0.45; rate = 4.5 * DT; } else if (p.turnTo) rate = (3.8 + 2.2 * a.agi) * DT; const dy = angDiff(ty, p.yaw); /* while he kicks the body stays quiet: the hips open, he does not spin */ p.turn = clamp(dy, -rate, rate); p.yaw += p.turn;
    p.x = clamp(p.x, -L - 4.2, L + 4.2); p.z = clamp(p.z, -W - 3.4, W + 3.4);
    if (own && !p.act?.done) this.carry(p, nv);
  }
  shoulder(p) { let s = 0; for (const q of this.teams[1 - p.team].players) { const d = hyp(q.x - p.x, q.z - p.z); if (d < 1.15 && q.stun <= 0) s = Math.max(s, (1.15 - d) * clamp(0.38 + (q.a.str - p.a.str) * 0.5, 0.12, 0.6)); } return Math.min(s, 0.26); }
  moveDive(p) { const D = p.dive; D.t += DT; const move = D.flat ? Math.abs(D.dz) : Math.max(-0.7, Math.abs(D.dz) - 1.35) /* close to him: the legs go away and the body falls behind the ball */, k = D.t < D.T ? 1 : Math.max(0, 1 - (D.t - D.T) / 0.35); const sp = clamp(move / D.T, -2.2, 4.2 + p.a.gkDiv); p.vz = Math.sign(D.dz) * sp * k; p.vx *= 0.85; if (D.t > (D.flat ? 0.5 : D.T + 1.25)) { p.dive = null; p.stun = 0.1; } }
  carry(p, v) { // close control: the ball is knocked ahead by the foot that is coming through, rolls, and is caught up with one stride later
    const b = this.ball; if (b.spot) { b.vx = b.vy = b.vz = 0; return; } if (p.act?.kind === "throwin") { b.x = p.x; b.z = p.z; b.y = 2.1; b.vx = b.vy = b.vz = 0; return; } if (p.gk && p.hands && p.dive && !p.dive.flat) { const D = p.dive, sd = Math.sign(D.dz) || 1, k = 0.35, tx = p.x - Math.sign(p.x) * 0.28, tz = p.z + sd * 0.5; b.vx = (tx - b.x) * k / DT; b.vz = (tz - b.z) * k / DT; b.x += (tx - b.x) * k; b.z += (tz - b.z) * k; b.y += (0.3 - b.y) * 0.3; b.vy = 0; return; } /* on the ground he pulls it to his chest */ if (p.gk && p.hands) { b.x = p.x + Math.cos(p.yaw) * 0.32; b.z = p.z + Math.sin(p.yaw) * 0.32; b.y += ((p.act?.kind === "punt" ? 0.45 : 1.12) - b.y) * 0.3; b.vx = p.vx; b.vz = p.vz; b.vy = 0; return; }
    const left = p.foot === "L", close = v < 3.6 || p.move, beat = close ? 0.5 : 1, tau = (((p.ph - (left ? 0.92 : 0.42) + 1) % beat) / beat) ** 0.72, push = 0.37 + (p.act ? 0 : v * (0.036 + 0.075 * (1.1 - p.a.dri)) * (close ? 0.6 : 1) * 4 * tau * (1 - tau)), dir = v > 1 && !p.turnTo && !p.act ? Math.atan2(p.vz, p.vx) : p.yaw;
    if (v < 1 || p.turnTo) p.bd = p.yaw; p.bd += clamp(angDiff(dir, p.bd), -1, 1) * (tau < 0.3 || p.move ? 0.45 : 0.12); const off = clamp(angDiff(p.bd, dir), -0.8, 0.8), an = dir + off, side = (left ? -1 : 1) * 0.11; // the ball changes direction when it is touched, not in between
    const tx = p.x + Math.cos(an) * push - Math.sin(an) * side, tz = p.z + Math.sin(an) * push + Math.cos(an) * side, k = 1 - Math.exp(-DT * 16), ox = b.x, oz = b.z, rx = (tx - p.vx * DT - b.x) * k, rz = (tz - p.vz * DT - b.z) * k, m = Math.min(1, (6.5 * DT) / (hyp(rx, rz) || 1)); b.x += rx * m + p.vx * DT; b.z += rz * m + p.vz * DT; b.y = Math.max(BR, b.y + (BR - b.y) * 0.35); b.vx = (b.x - ox) / DT; b.vz = (b.z - oz) / DT; b.vy = 0; b.last = p; if (tau < p.tau - 0.3) this.mark(p, 1); p.tau = tau; // a new touch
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
  /** remembers the exact point and moment the ball met something. The drawing bends the ball's path there and puts the player's boot on it */
  mark(p, f = this.part, part = "foot") { const b = this.ball; b.hit = { t: this.t, f, x: b.x, y: b.y, z: b.z }; if (p) p.hit = { t: this.t - DT + f * DT, x: b.x, y: b.y, z: b.z, vx: b.vx - p.vx, vz: b.vz - p.vz, part }; }
  ballStep(h) {
    const b = this.ball; b.kickAge = (b.kickAge ?? 9) + h; b.recvAge = (b.recvAge ?? 9) + h; if (b.owner || b.held) return; const ox = b.x, oy = b.y, oz = b.z;
    const up = b.y > 0.25, s = hyp(b.vx, b.vy, b.vz), k = 1 - (up ? airDrag(s) : DRAG) * s * h; b.vx *= k; b.vy *= k; b.vz *= k;
    if (up) { const ax = -b.spin * b.vz * h; b.vz += b.spin * b.vx * h; b.vx += ax; b.vy -= b.top * hyp(b.vx, b.vz) * h; if (b.knuckle && s > 17) b.vz += Math.sin(b.kickAge * 9 + b.kph) * b.knuckle * h; } if (b.spin) b.spin *= 1 - 0.12 * h; // Magnus force: a spinning ball is pushed sideways to its flight; one struck without spin wobbles
    if (b.y > BR + 1e-3 || b.vy > 0) b.vy -= GRAV * h; b.x += b.vx * h; b.y += b.vy * h; b.z += b.vz * h;
    if (b.y <= BR) { b.y = BR; if (b.vy < -0.7) { this.mark(); this.outbox.push({ type: "bounce", v: -b.vy }); b.vy *= -0.58; const f = 0.84 + clamp(b.top, -0.08, 0.1); b.vx *= f; b.vz *= f; b.spin *= 0.4; b.top *= 0.3; b.knuckle = 0; } else { b.vy = 0; const v = hyp(b.vx, b.vz), n = Math.max(0, v - ROLL * h); if (v > 0) { b.vx *= n / v; b.vz *= n / v; } } }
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
    const b = this.ball, s = b.shot, T = this.teams[1 - s.team], p = T.players.find((q) => q.gk); if (!p) return; const ahead = (p.x - b.x) * Math.sign(b.vx); if (ahead > 0.3 || ahead < -0.4) return; // judged at the moment the ball passes his hands
    const a = p.a, D = p.dive; let d; // distance from the ball to the keeper's body and outstretched arms
    if (D && !D.flat) { const k = clamp(D.t / Math.max(D.T, 0.1), 0, 1), len = 0.35 + 1.2 * k, hy = lerp(1.0, D.h, k), hz = p.z + Math.sign(D.dz) * len; d = segDist3(0, b.y, b.z, 0, 0.75, p.z, 0, hy, hz); }
    else d = segDist3(0, b.y, b.z, 0, 0.1, p.z, 0, 1.95, p.z) - 0.18 - (Math.abs(b.z - p.z) < 0.9 ? 0.12 : 0);
    s.luck ??= this.r.n(); const lim = K.sv + 0.18 * a.gkDiv + 0.09 * a.gkRef - this.teams[s.team].edge * 0.07 - 0.01 * (hyp(b.vx, b.vy, b.vz) - 22) + 0.09 * s.luck; if (d > lim) return; // a harder shot is harder to reach
    this.mark(p, this.part, b.y < 0.5 && !D ? "foot" : "hands"); const v = hyp(b.vx, b.vy, b.vz); s.done = true; s.res = "saved"; this.creditSot(s); p.st.saves++; T.stats.saves++; const hold = this.r() < clamp(1.35 - v / 27 + (a.gkHan - 0.75) * 1.2 - (D && !D.flat ? 0.42 : 0), 0.04, 0.96);
    this.emit("save", { p, shot: s, hold });
    if (hold) { this.take(p, true); p.hands = true; } else { const out = Math.sign(b.z - p.z) || (this.r() < 0.5 ? 1 : -1), sg = -Math.sign(p.x); const wide = this.r() < 0.78; b.vx = wide ? -sg * (2 + this.r() * 3) : sg * (3 + this.r() * 5); b.vz = out * (3.5 + this.r() * 5); b.vy = 1 + this.r() * 3; b.last = p; b.target = null; b.kickAge = 0; p.cool = 0.4; }
  }
  creditSot(s) { if (!s.sot) { s.sot = true; s.p.st.sot++; this.teams[s.team].stats.sot++; const g = this.teams[1 - s.team].players.find((p) => p.gk).st; g.faced++; g.xgf += s.xg; } }
  /** the ball is still on its way to him: he lets it come to his foot instead of playing it from a distance */
  coming(p) { const b = this.ball, vx = b.vx - p.vx, vz = b.vz - p.vz; return (b.x - p.x) * vx + (b.z - p.z) * vz < 0 || (hyp(vx, vz) < 1.5 && hyp(b.x - p.x, b.z - p.z) > 0.55); }
  touchBodies() { // first touches, interceptions, blocks
    const b = this.ball, v = hyp(b.vx, b.vy, b.vz); let who = null, bd = 9; const q = b.target, dq = q && q.cool <= 0 && q.stun <= 0.25 ? hyp(b.x - q.x, b.z - q.z) : 9;
    for (const p of this.all) { if (p.cool > 0 || p.stun > 0.25 || p.dive || (b.last === p && b.kickAge < 0.3)) continue; const d = hyp(b.x - p.x, b.z - p.z), foe = b.last && b.last.team !== p.team; if (foe && dq < 1.1 && dq < d) continue; const R = b.shot ? (foe && !p.gk ? 0.56 : p.gk && foe ? 0.5 : 0.3) : foe ? 0.26 + 0.2 * p.a.int : b.y > 1.25 ? 0.85 : Math.min(0.8, 0.55 + 0.2 * p.a.ctl + (p === b.target ? 0.1 : 0)); if (d < R && d < bd && !(d > (b.y > 1.25 ? 0.28 : 0.38) && this.coming(p)) && b.y < (p.gk ? 2.5 : 1.95 + (p.h ? (p.h - 180) / 100 : 0))) { bd = d; who = p; } }
    if (!who) return; const p = who, foe = b.last && b.last.team !== p.team, T = this.teams[p.team];
    if (this.off && this.off.has(p) && b.last && b.last.team === p.team) { T.stats.off++; p.st.off++; this.emit("offside", { p, team: p.team }); this.restart({ type: "free", team: 1 - p.team, x: clamp(p.x, -L + 1, L - 1), z: p.z, off: true }); return; }
    if (b.shot && !b.shot.done) { if (p.gk && foe) return; this.mark(p); b.shot.done = true; if (foe) { b.shot.res = "blocked"; this.emit("block", { p, shot: b.shot }); this.defAct(p, "blk"); } const k = 0.32; b.vx = -b.vx * k + (this.r() - 0.5) * 5; b.vz = b.vz * 0.5 + (this.r() - 0.5) * 6; b.vy = 1 + this.r() * 2.5; b.last = p; p.cool = 0.3; b.target = null; return; }
    if (b.y <= 1.25) this.mark(p); else { this.header(p, T, foe); return; }
    const diff = clamp((v - 7) / 24, 0, 1) + (b.y > 0.6 ? 0.12 : 0) + this.pressure(p, 1.8) * 0.16, ok = p.gk || this.r() < clamp(1.06 - diff * (1.35 - 0.95 * p.a.ctl) - (foe ? 0.1 - 0.12 * p.a.int : 0), 0.15, 0.995);
    if (foe && b.passFrom) { this.defAct(p, "inter"); T.stats.inter++; }
    if (ok) this.take(p); else { if (!foe && p === b.target) { p.st.mis++; p.st.lost++; } b.vx = b.vx * 0.25 + p.vx * 0.5 + (this.r() - 0.5) * 3; b.vz = b.vz * 0.25 + p.vz * 0.5 + (this.r() - 0.5) * 3; b.vy = this.r() * 1.5; b.last = p; b.target = null; p.cool = 0.28; b.kickAge = 0.3; b.passFrom = null; }
  }
  take(p, quiet) {
    const b = this.ball, T = this.teams[p.team]; if (b.passFrom && b.passFrom.team === p.team && b.passFrom !== p) this.completed(p); else if (b.last && b.last.team !== p.team) { b.last.st.lost++; b.passFrom = null; }
    b.spell++; if (this.side !== p.team) { this.side = p.team; T.stats.wins++; if (!quiet && !b.shot) p.st.rec++; for (const q of T.players) if (this.t - q.prT < 4) { q.st.pressW++; q.prT = -99; } } p.cx = p.x; p.cz = p.z; p.bd = p.yaw; p.move = p.duel = p.turnTo = null; p.space = 0; p.tk = null;
    const uu = p.x * T.side; if (inBox(uu, p.z)) p.st.boxT++; if (uu > 17.5) T.stats.f3T++;
    b.owner = p; b.last = p; b.target = null; b.passTo = null; b.spin = 0; b.inNet = 0; if (b.shot) b.shot.done = true; b.shot = null; this.off = null; p.hold = 0; p.think = 0.05; p.st.touches++; p.st.pos.push([p.x * T.side, p.z * T.side]); p.run = 0; p.drb = 0;
    if (p.gk && Math.abs(p.x) > L - 16.5 && Math.abs(p.z) < 20 && (quiet || b.y > 0.5 || !b.passFrom)) p.hands = true;
    const c = this.control; if (c) { if (c.team === p.team) { if (!p.gk) c.player = p; } else if (c.auto !== false && c.player && hyp(c.player.x - p.x, c.player.z - p.z) > 7) this.switchPlayer(true); }
  }
  header(p, T, foe) {
    const b = this.ball, O = this.opp(T); let win = p, bs = -9; for (const q of this.all) { const d = hyp(b.x - q.x, b.z - q.z); if (d > 0.9 || q.stun > 0 || q.cool > 0) continue; const s = q.gk ? (Math.abs(q.x) > L - 16 ? 1.25 + 0.5 * q.a.gkPos : 0) : q.a.hea * 0.5 + q.a.jmp * 0.35 + ((q.h || 182) - 175) * 0.018 + q.a.str * 0.15 - d * 0.25 + this.r() * 0.5 + (q === b.target ? 0.3 : 0); if (s > bs) { bs = s; win = q; } }
    p = win; T = this.teams[p.team]; foe = b.last && b.last.team !== p.team; if (!p.gk) for (const q of this.opp(T).players) if (!q.gk && hyp(b.x - q.x, b.z - q.z) < 1.9) { p.st.aeA++; p.st.aeW++; p.st.duA++; p.st.duW++; q.st.aeA++; q.st.duA++; break; }
    if (this.off && this.off.has(p) && b.last.team === p.team) { T.stats.off++; p.st.off++; this.emit("offside", { p, team: p.team }); this.restart({ type: "free", team: 1 - p.team, x: p.x, z: p.z, off: true }); return; }
    this.mark(p, this.part, p.gk ? "hands" : b.y > 1.45 ? "head" : "chest"); if (p.gk) { this.take(p, true); p.hands = true; this.outbox.push({ type: "act", p, kind: "catch", c: 0 }); this.emit("claim", { p }); p.st.claim++; return; }
    if (b.y < 1.7 && this.pressure(p, 2.2) < 0.2 && this.r() < p.a.ctl) { b.vx *= 0.1; b.vz *= 0.1; b.vy = -1; b.y = 0.9; this.take(p); return; } // chest it down
    this.outbox.push({ type: "act", p, kind: "header", c: 0.05 }); const u = this.U(T, p.x), { d } = shotGeometry(u, p.z); if (!foe && b.passFrom && b.passFrom.team === p.team && b.passFrom !== p) this.completed(p);
    if (d < 13.5 && u < L - 0.8) { const press = this.pressure(p, 2.2); b.passFrom = foe ? null : b.passFrom; this.strike(p, T, { head: true, tz: (this.r() < 0.5 ? -1 : 1) * GW * 0.68, ty: this.r() < 0.6 ? 0.5 : 1.7, xg: xgOf(u, p.z * T.side, 1, press, this.laneCount(p, T)), press, pen: 0, d, power: 0.6, set: b.set }); return; }
    if (foe) { if (u < -22) this.defAct(p, "clr"); else if (b.passFrom) { this.defAct(p, "inter"); T.stats.inter++; } } let best = null, bv = 9; for (const q of T.players) { if (q === p || q.gk) continue; const dd = hyp(q.x - p.x, q.z - p.z), s = Math.abs(dd - 9) + (this.U(T, q.x) < u ? 3 : 0); if (dd > 4 && dd < 20 && s < bv) { bv = s; best = q; } }
    const an = best && this.r() < 0.45 + 0.4 * p.a.hea ? Math.atan2(best.z - p.z, best.x - p.x) : Math.atan2(this.r.n() * 0.6, T.side), sp = u < -25 ? 13 : 8.5; b.vx = Math.cos(an) * sp; b.vz = Math.sin(an) * sp; b.vy = u < -25 ? 5 : 1.5; b.last = p; b.target = best; b.kickAge = 0; b.passFrom = null; p.cool = 0.4; this.off = null;
  }

  // ------------------------------------------------------------ tackles and fouls
  contests() { // keepers coming out at the feet of a forward; everything else goes through startTackle / startSlide
    const b = this.ball, p = b.owner; if (!p || p.gk) return; const O = this.teams[1 - p.team], q = O.players.find((x) => x.gk); if (q.cool > 0 || q.stun > 0 || hyp(b.x - q.x, b.z - q.z) > 1.35 || p.act || !inBox(-this.U(O, b.x), b.z)) return; q.dive = { side: Math.sign(b.z - q.z) || 1, t: 0, dz: clamp((b.z - q.z) * 1.1, -1.4, 1.4), h: 0.1, T: 0.18, smother: true }; // down at his feet
    q.cool = 0.5 + this.r() * 0.25; q.st.tkA++; if (this.r() < 0.45 + 0.35 * q.a.gkRef) this.winBall(q, p, true); else { q.stun = 0.35 + 0.35 * p.a.dri; this.outbox.push({ type: "beaten", p: q, by: p }); }
  }
  /** the boot arrives: win the ball, knock it loose, miss it, or catch the man */
  resolveTackle(q, slide) {
    const b = this.ball, p = b.owner; q.st.tkA++; if (!p || p.team === q.team || (p.gk && p.hands)) { if (!p) q.st.tkA--; return; }
    const T = this.teams[p.team], d = hyp(b.x - q.x, b.z - q.z); if (d > (slide ? 1.4 : 1.08 + 0.18 * q.a.tck)) { q.stun = 0.28; return; }
    const human = this.control ? (this.control.team === q.team ? 0.06 : [-0.12, 0, 0.09][this.level]) : 0, behind = Math.cos(angDiff(Math.atan2(q.z - p.z, q.x - p.x), p.yaw)) < -0.35, loose = hyp(b.x - p.x, b.z - p.z) > 0.78;
    const win = clamp(K.tw + (q.a.tck * 0.65 + q.a.str * 0.15 + q.a.int * 0.2 - (p.a.dri * 0.6 + p.a.agi * 0.2 + p.a.str * 0.2)) * 0.95 + (loose ? 0.16 : 0) + (behind ? -0.16 : 0.04) + (slide ? 0.08 : 0) + (p.act ? 0.1 : 0) - (p.move ? 0.22 * p.a.dri : 0) - T.edge * 0.05 + human, 0.08, 0.88);
    if (this.r() < win) { this.winBall(q, p, this.r() < 0.6, slide); return; }
    if (this.r() < (0.21 + (behind ? 0.24 : 0) + (slide ? 0.24 : 0)) * (0.6 + 0.8 * q.a.agg) * (inBox(this.U(T, p.x), p.z) ? 0.3 : 1)) { this.foul(q, p, slide, behind); return; }
    q.stun = 0.32 + 0.3 * p.a.dri; if (!p.duel) p.st.drbA++; p.duel = null; this.wonDuel(p, q); this.outbox.push({ type: "beaten", p: q, by: p });
  }
  winBall(q, p, clean, slide) {
    const b = this.ball, O = this.teams[q.team]; this.defAct(q, "tackles"); O.stats.tackles++; q.st.duA++; q.st.duW++; p.st.duA++; p.st.lost++; p.st.disp++; this.endCarry(p); this.emit("tackle", { p: q, on: p }); const down = this.r() < (slide ? 0.6 : 0.12) + (q.a.str - p.a.bal) * 0.5; p.stun = down ? 2 : 0.45; p.down = down; this.outbox.push({ type: "act", p, kind: down ? "fall" : "stumble", c: 0 }); p.act = p.move = p.duel = p.turnTo = null; b.passFrom = null; b.owner = null; b.last = q; b.target = null; b.kickAge = 0.4;
    this.mark(q, 1); if (clean) { p.cool = 0.6; this.take(q); if (q.gk) q.hands = true; } else { const m = O.players.filter((x) => x !== q && !x.gk).sort((x, y) => hyp(x.x - b.x, x.z - b.z) - hyp(y.x - b.x, y.z - b.z))[0], an = (m ? Math.atan2(m.z - b.z, m.x - b.x) : q.yaw) + this.r.n() * 0.7; b.vx = Math.cos(an) * 5.5; b.vz = Math.sin(an) * 5.5; b.vy = 0.8; p.cool = 0.6; q.cool = 0.25; } // the ball goes away from the man who lost it, not back to him
  }
  foul(q, p, slide, behind) {
    const O = this.teams[q.team], T = this.teams[p.team], u = this.U(T, p.x), pen = u > L - 16.5 && Math.abs(p.z) < 20.15; O.stats.fouls++; this.defAct(q, "fouls"); p.st.fouled++; p.st.duA++; p.st.duW++; q.st.duA++; this.endCarry(p);
    // the referee: reckless challenges and fouls that stop an attack are yellow; taking away a clear run at goal, or a wild slide from behind, is red
    const cover = O.players.filter((x) => !x.gk && x !== q && this.U(T, x.x) > u - 1 && Math.abs(x.z - p.z) < 18).length, clear = cover === 0 && u > 8 && Math.abs(p.z) < 22, r = this.r(); let card = null;
    if (!q.gk && ((clear && !pen && r < 0.07) || (slide && behind && r < 0.04))) card = "red"; else if (r < 0.2 + (slide ? 0.2 : 0) + (behind ? 0.16 : 0) + (cover < 2 && u > 0 ? 0.25 : 0) + (pen ? 0.1 : 0)) card = !q.yellow ? "yellow" : !q.gk && this.r() < 0.5 ? "second" : null; // referees think twice about a second yellow
    if (card === "yellow" || card === "second") { q.yellow++; q.st.yellow++; O.stats.yellow++; }
    this.emit("foul", { p: q, on: p, card, pen }); this.outbox.push({ type: "act", p, kind: "fall", c: 0 }); p.stun = 2.2; p.down = true;
    this.restart({ ...(pen ? { type: "penalty", x: (L - 11) * T.side, z: 0 } : { type: "free", x: clamp(p.x, -L + 2, L - 2), z: clamp(p.z, -W + 0.5, W - 0.5) }), team: T.i, after: card ? 3.6 : pen ? 2.2 : 1.6, card, by: q }); if (card && card !== "yellow") this.sendOff(q);
  }
  sendOff(q) { // his team plays on with one man fewer
    const O = this.teams[q.team]; q.out = true; q.st.red = 1; O.stats.red++; q.cool = 1e9; q.setTarget = null; O.players = O.players.filter((x) => x !== q); if (this.control?.player === q) this.switchPlayer(true);
  }

  // ------------------------------------------------------------ goals, out of play, restarts
  bounds() {
    const b = this.ball, sd = Math.sign(b.x); if (b.owner && !b.owner.act && Math.abs(b.x) <= L + BR && Math.abs(b.z) <= W + BR) return;
    if (b.owner?.act?.kind === "throwin") return; if (b.inNet && Math.abs(b.x) > L + BR) { this.goal(sd); return; }
    if (Math.abs(b.x) > L + BR) { const defT = this.teams.find((T) => -T.side === sd), last = b.last ? b.last.team : defT.i; if (b.shot && !b.shot.done) b.shot.done = true; if (last === defT.i) { const A = this.opp(defT); A.stats.corners++; this.emit("corner", { team: A.i }); this.restart({ type: "corner", team: A.i, x: (L - 0.3) * sd, z: (W - 0.3) * (Math.sign(b.z) || 1) }); } else { this.emit("goalkick", { team: defT.i, shot: b.shot }); this.restart({ type: "goalkick", team: defT.i, x: (L - 5.5) * sd, z: 5 * (Math.sign(b.z) || 1) }); } return; }
    if (Math.abs(b.z) > W + BR) { const last = b.last ? b.last.team : 0; this.restart({ type: "throw", team: 1 - last, x: clamp(b.x, -L + 1, L - 1), z: Math.sign(b.z) * (W + 0.15) }); }
  }
  goal(sd) {
    const T = this.teams.find((t) => t.side === sd), b = this.ball, s = b.shot && b.shot.team === T.i ? b.shot : this.shots.length && this.t - this.shots.at(-1).t0 < 2.5 && this.shots.at(-1).team === T.i ? this.shots.at(-1) : null; this.score[T.i]++; let own = false, scorer = s ? s.p : b.last;
    if (s) { s.res = "goal"; s.done = true; this.opp(T).players.find((p) => p.gk).st.conc++; this.creditSot(s); s.p.st.goals++; if (s.assist) s.assist.st.assists++; } else if (scorer && scorer.team !== T.i) own = true; else if (scorer) scorer.st.goals++;
    this.emit("goal", { p: scorer, team: T.i, own, assist: s && s.assist, shot: s, score: [...this.score] }); this.restart({ type: "kickoff", team: 1 - T.i, x: 0, z: 0, after: 5.6, scorer });
  }
  restart(R, first) {
    const b = this.ball; if (b.owner) { b.owner.hands = false; b.owner.act = null; } for (const p of this.all) { p.tk = p.move = p.duel = p.turnTo = null; p.lag = 0; } b.owner = null; b.spin = b.top = b.knuckle = 0; b.shot = null; b.target = null; b.passFrom = null; b.set = null; this.off = null; this.phase = "dead"; const T = this.teams[R.team]; R.t = 0; R.placed = false;
    R.wait = first ? 0 : R.after || { throw: 0.7, goalkick: 1.5, corner: 1.5, free: 1.6, penalty: 2.2, kickoff: 1 }[R.type]; R.cut = R.type !== "throw"; R.go = R.wait + { throw: 1.3, goalkick: 1.3, corner: 1.7, free: 1.5, penalty: 2.2, kickoff: first ? 1.6 : 1.3 }[R.type]; this.dead = R;
  }
  stepDead() {
    const R = this.dead, b = this.ball, T = this.teams[R.team], O = this.opp(T); R.t += DT; if (R.card && R.t < 2.8 && !R.placed) R.by.setTarget = { x: R.by.x, z: R.by.z, v: 0.2 }; // he waits for the referee
    if (R.scorer && !R.placed) { const s = R.scorer, C = this.teams[s.team]; if (R.t < R.wait) { const gx = clamp(s.x + 0, -L, L); s.setTarget = { x: R.cx ?? (R.cx = Math.sign(gx) * (L - 4)), z: R.cz ?? (R.cz = (Math.sign(s.z) || 1) * (W - 5)), v: 0.8 }; for (const q of C.players) if (q !== s && !q.gk && hyp(q.x - s.x, q.z - s.z) < 35) q.setTarget = { x: s.x + Math.cos(q.k * 2) * 1.5, z: s.z + Math.sin(q.k * 2) * 1.5, v: 0.8 }; } }
    if (R.t >= R.wait && !R.placed) { R.placed = true; this.place(R, T, O); if (R.cut) { this.outbox.push({ type: "cut", kind: R.type }); } this.emit("restart", { kind: R.type, team: T.i }); }
    if (!R.placed) return; b.held = true; b.vx = b.vy = b.vz = 0; if (R.type !== "throw") { b.x = R.x; b.z = R.z; b.y = BR; } const k = R.taker, dir = Math.atan2(-k.z, T.side * L - k.x);
    if (R.type === "throw") { k.setTarget = { x: R.x, z: R.z + Math.sign(R.z) * 0.25, v: 0.95, look: { x: R.x, z: 0 } }; if (hyp(k.x - R.x, k.z - R.z) < 0.7) { b.x += (k.x - b.x) * 0.35; b.z += (k.z - b.z) * 0.35; b.y += (2.05 - b.y) * 0.35; } else { const dx = R.x - b.x, dz = R.z - b.z, m = Math.min(1, (16 * DT) / (hyp(dx, dz) || 1)); b.x += dx * m; b.z += dz * m; b.y = BR; } } // the ball is rolled back to the line, then he picks it up
    else if (R.t <= R.go - (R.type === "kickoff" ? 0 : 0.95)) k.setTarget = { x: R.wx, z: R.wz, v: 0.2, look: b }; // the taker waits at his mark
    else k.setTarget = { x: b.x - Math.cos(R.aim ?? dir) * 0.45, z: b.z - Math.sin(R.aim ?? dir) * 0.45, v: 0.72, look: b };
    const c = this.control; if (c && c.team === R.team && (R.type === "penalty" || R.direct) && !k.act) { c.player = k; c.setPiece = R.type; R.aim = Math.atan2(clamp(c.z, -1, 1) * 3, T.side * L - k.x); if (!c.shot && R.t < R.go + 9) return; } else if (c) c.setPiece = null; // the human takes penalties and shooting free kicks himself
    if (R.t >= R.go && (R.type !== "throw" || hyp(k.x - R.x, k.z - R.z) < 0.9 || R.t > R.go + 3)) this.takeRestart(R, T, O);
  }
  place(R, T, O) { // walk (or cut) everybody into their set-piece positions
    const put = (p, x, z, look) => { p.x = clamp(x, -L - 2.5, L + 2.5); p.z = clamp(z, -W - 2.5, W + 2.5); p.vx = p.vz = 0; p.dive = p.slide = p.act = null; p.stun = 0; p.down = false; p.run = 0; p.yaw = p.pyaw = Math.atan2((look?.z ?? R.z) - p.z, (look?.x ?? R.x) - p.x); p.px_ = p.x; p.pz_ = p.z; }, s = T.side, b = this.ball; b.inNet = 0;
    for (const p of this.all) { p.setTarget = null; if (R.cut) { p.dive = null; p.hands = false; if (p.out) put(p, p.x * 0.4, -W - 3.2); } } const out = (X) => X.players.filter((p) => !p.gk), GKs = [T, O].map((X) => X.players.find((p) => p.gk));
    if (R.type === "kickoff") {
      for (const X of this.teams) { X.lineU = -22; X.hasK = 0.5; for (const p of X.players) { const u = p.gk ? -L + 3 : Math.min(-1.2, -40 + p.tier * 38 + 5), w = p.w0 * 0.85; let x = u * X.side, z = w * X.side; if (X !== T && hyp(x, z) < 9.6) { const n = 9.6 / (hyp(x, z) || 1); x = x * n || -9.6 * X.side; z *= n; } put(p, x, z, { x: 0, z: 0 }); } }
      const f = out(T).sort((a, c) => c.tier - a.tier); R.taker = f[0]; put(f[0], -0.45 * s, 0.1, { x: 0, z: 0 }); put(f[1], -1.5 * s, 7.5, { x: 0, z: 0 });
    } else if (R.type === "corner") {
      const A = out(T), D = out(O), cz = Math.sign(R.z), kick = A.reduce((m, p) => (p.a.crs > m.a.crs && p.cat !== "FWD" ? p : m), A.find((p) => p.cat !== "FWD") || A[0]); R.taker = kick; R.aim = Math.atan2(-cz, -0.45 * s); put(kick, R.x - Math.cos(R.aim) * 2.5, R.z - Math.sin(R.aim) * 2.5);
      const box = A.filter((p) => p !== kick).sort((a, c) => c.a.hea + (c.h || 180) / 200 - a.a.hea - (a.h || 180) / 200), sp = [[6.2, 2.2], [7.5, -2.5], [9.5, 0.5], [11.5, -5], [12, 4.5], [17.5, -1], [20, 9]]; box.forEach((p, i) => (i < 7 ? put(p, (L - sp[i][0]) * s, sp[i][1] * cz + this.r() - 0.5) : put(p, (3 - i) * 2.6 * s, (i - 8) * 14)));
      const dm = D.sort((a, c) => c.a.hea - a.a.hea); dm.forEach((p, i) => { if (i < 6) put(p, (L - sp[i][0] + 1.0) * s, sp[i][1] * cz + 0.4); else if (i === 6) put(p, (L - 0.9) * s, 3.0 * cz); else if (i === 7) put(p, (L - 5) * s, 5.5 * cz); else if (i === 8) put(p, (L - 18) * s, 6 * cz); else put(p, (i - 9) * 6 * s + 4 * s, (i - 9) * 10); }); put(GKs[1], (L - 0.9) * s, 0.4 * cz); put(GKs[0], (-L + 14) * s, 0);
    } else if (R.type === "goalkick") { for (const X of this.teams) { X.lineU = X === T ? -30 : -6; X.hasK = X === T ? 1 : 0; for (const p of out(X)) { const u = X === T ? -33 + p.tier * 44 : -14 + p.tier * 34; put(p, u * X.side, p.w0 * 0.92 * X.side); } } R.taker = GKs[0]; put(GKs[0], R.x - 1.6 * s, R.z + 0.6, { x: 0, z: 0 }); put(GKs[1], (L - 7) * s, 0); R.aim = s > 0 ? 0 : Math.PI; }
    else if (R.type === "penalty") { const A = out(T); R.taker = A.reduce((m, p) => ((p.a.pen || p.a.fin) > (m.a.pen || m.a.fin) ? p : m), A[0]); let i = 0; for (const p of [...A, ...out(O)]) if (p !== R.taker) { put(p, (L - 18.5 - (i % 3) * 1.6) * s, -13 + i * 1.4); i++; } put(R.taker, R.x - 2.6 * s, -0.9 * s); put(GKs[1], (L - 0.25) * s, 0); put(GKs[0], (-L + 6) * s, 0); R.aim = s > 0 ? 0 : Math.PI; }
    else if (R.type === "free") {
      const u = this.U(T, R.x), d = hyp(L - u, R.z), A = out(T); R.direct = d < 29 && Math.abs(R.z) < 17 && !R.off; R.taker = R.direct ? A.reduce((m, p) => (p.a.fk + p.a.crv * 0.4 > m.a.fk + m.a.crv * 0.4 ? p : m), A[0]) : A.reduce((m, p) => (hyp(p.x - R.x, p.z - R.z) < hyp(m.x - R.x, m.z - R.z) ? p : m), A[0]);
      const g = Math.atan2(-R.z, s * L - R.x); R.aim = g; for (const X of this.teams) { const has = X === T, ub = this.U(X, R.x), ln = clamp(ub * 0.62 - (has ? 9 : 14), -38, 12); X.lineU = ln; for (const p of out(X)) { let uu = ln + p.tier * (has ? 40 : 27), w = p.w0 * (has ? 0.9 : 0.65) + R.z * X.side * 0.2; if (has) uu = Math.min(uu, L - 9); put(p, uu * X.side, w * X.side); } } put(R.taker, R.x - Math.cos(g) * 1.9 - Math.sin(g) * 0.5, R.z - Math.sin(g) * 1.9 + Math.cos(g) * 0.5);
      if (R.direct) { const wl = out(O).sort((a, c) => a.tier - c.tier).slice(2, 6); wl.forEach((p, i) => put(p, R.x + Math.cos(g) * 9.2 - Math.sin(g) * (i - 1.5) * 0.66, R.z + Math.sin(g) * 9.2 + Math.cos(g) * (i - 1.5) * 0.66)); put(GKs[1], (L - 1.2) * s, -Math.sign(R.z || 1) * -0.9); }
      for (const p of this.all) if (p.team !== T.i) { const dd = hyp(p.x - R.x, p.z - R.z); if (dd < 9.1) { const n = 9.15 / (dd || 1); p.x = R.x + (p.x - R.x || 1) * n; p.z = R.z + (p.z - R.z) * n; p.px_ = p.x; p.pz_ = p.z; } }
    } else if (R.type === "throw") { const A = out(T); R.taker = A.reduce((m, p) => { const f = (q) => hyp(q.x - R.x, q.z - R.z) - (q.cat === "DEF" && Math.abs(q.w0) > 15 ? 8 : 0) + (q.cat === "FWD" ? 6 : 0); return f(p) < f(m) ? p : m; }, A[0]); }
    if (R.cut) this.collide(); R.wx = R.taker.x; R.wz = R.taker.z; for (const p of this.all) { p.px_ = p.x; p.pz_ = p.z; if (R.cut && p !== R.taker) p.setTarget = { x: p.x, z: p.z, v: 0.2, look: { x: R.x, z: R.z } }; }
  }
  takeRestart(R, T, O) {
    const b = this.ball, k = R.taker; b.held = false; this.phase = "live"; for (const p of this.all) { p.setTarget = null; p.think = 0.2; } b.owner = k; b.last = k; k.cx = k.x; k.cz = k.z; k.hold = 1; k.act = null; k.hands = false; b.kickAge = 0; b.spot = R.type !== "throw"; const s = T.side; this.noOffside = R.type !== "free";
    const cu = this.control?.team === T.i ? this.control : null, us = cu?.shot; if (cu) { cu.setPiece = null; cu.shot = cu.kick = null; }
    if (us && (R.type === "penalty" || R.direct)) { const fk = R.type !== "penalty", sz = Math.abs(cu.z) > 0.15 ? Math.sign(cu.z) : this.r() < 0.5 ? -1 : 1, { d } = shotGeometry(this.U(T, k.x), k.z), tz = sz * GW * (0.55 + 0.32 * Math.min(1, Math.abs(cu.z))), over = Math.max(0, us.power - 0.85) * 4; this.startAct(k, "shot", 0.3, { x: L * s, z: tz }, () => this.strike(k, T, { tz, ty: (fk ? 1.5 : 0.3) + us.power * (fk ? 0.6 : 1.5) + over, xg: fk ? clamp(0.11 - (d - 18) * 0.005, 0.03, 0.12) : 0.78, press: 0, pen: 0, d, power: fk ? 0.1 + us.power * 0.45 : 0.35 + us.power * 0.6, fk: true, set: fk ? "Free kick" : "Penalty", foot: k.foot }), k.foot); return; }
    if (R.type === "penalty") { const tz = (this.r() < 0.5 ? -1 : 1) * GW * (0.6 + 0.22 * this.r()); this.startAct(k, "shot", 0.3, { x: L * s, z: tz }, () => this.strike(k, T, { tz, ty: this.r() < 0.6 ? 0.4 : 1.6, xg: 0.78, press: 0, pen: 0, d: 11, power: 0.75, fk: true, set: "Penalty" }), k.foot); return; }
    if (R.type === "corner") { const cz = Math.sign(R.z), box = T.players.filter((p) => p !== k && !p.gk && Math.hypot(p.x - L * s, p.z) < 16), q = box[(this.r() * box.length) | 0] || T.players[9]; b.set = "Corner"; this.pass(k, T, { to: q, tx: q.x - 0.8 * s, tz: q.z + cz * 0.5, d: hyp(q.x - b.x, q.z - b.z), type: "cross", air: 1.25 }); return; }
    if (R.type === "free" && R.direct && this.r() < 0.72) { const tz = -Math.sign(R.z || 1) * GW * -0.72 * (this.r() < 0.6 ? 1 : -1), u = this.U(T, k.x), { d } = shotGeometry(u, k.z); this.startAct(k, "shot", 0.3, { x: L * s, z: tz }, () => { const f = k.a.fin; this.strike(k, T, { tz, ty: 1.9, xg: clamp(0.11 - (d - 18) * 0.005, 0.03, 0.12), press: 0, pen: 0, d, power: 0.35, fk: true, set: "Free kick", foot: k.foot }); }, k.foot); return; }
    if (R.type === "throw") { const near = T.players.filter((q) => q !== k && !q.gk).map((q) => ({ q, s: Math.abs(hyp(q.x - k.x, q.z - k.z) - 11) + this.pressure(q, 4) * 9 })).sort((a, c) => a.s - c.s)[0].q; const tx = clamp(near.x + near.vx * 0.5, -L + 1, L - 1), tz = clamp(near.z, -W + 1.5, W - 1.5), d = clamp(hyp(tx - k.x, tz - k.z), 4, 24); b.owner = k; this.startAct(k, "throwin", 0.25, { x: tx, z: tz }, () => { const an = Math.atan2(tz - b.z, tx - b.x), t = 0.55 + d * 0.025; b.y = 2.1; b.vx = (Math.cos(an) * d) / t; b.vz = (Math.sin(an) * d) / t; b.vy = (0.3 - 2.1) / t + 0.5 * GRAV * t; this.release(k, near); b.passFrom = null; k.cool = 0.8; this.off = null; }, "R"); return; }
    if (R.type === "goalkick" && this.r() < 0.45 + 0.3 * T.style.direct) { const f = T.players.filter((p) => p.tier > 0.5), q = f[(this.r() * f.length) | 0]; this.pass(k, T, { to: q, tx: q.x, tz: q.z, d: hyp(q.x - b.x, q.z - b.z), type: "long", air: 2.2 }); return; }
    const o = this.bestPass(k, T, 0, 0.002, true); if (o.to) this.pass(k, T, o); else { const q = T.players.filter((p) => p !== k && !p.gk).sort((a, c) => hyp(a.x - k.x, a.z - k.z) - hyp(c.x - k.x, c.z - k.z))[0]; const d = hyp(q.x - b.x, q.z - b.z); this.pass(k, T, { to: q, tx: q.x, tz: q.z, d, v0: groundV0(d, 5), type: "pass" }); }
  }
  /** play to the end without drawing; used for "skip to full time", batch runs and tests */
  finish(max = 60 * 60 * 30) { let n = 0; while (this.phase !== "over" && n++ < max) { this.step(); this.outbox.length = 0; } return this; }
}
export function segDist(px, pz, ax, az, bx, bz) { const dx = bx - ax, dz = bz - az, t = clamp(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1), 0, 1); return hyp(px - ax - dx * t, pz - az - dz * t); }
function segDist3(px, py, pz, ax, ay, az, bx, by, bz) { const dx = bx - ax, dy = by - ay, dz = bz - az, t = clamp(((px - ax) * dx + (py - ay) * dy + (pz - az) * dz) / (dx * dx + dy * dy + dz * dz || 1), 0, 1); return hyp(px - ax - dx * t, py - ay - dy * t, pz - az - dz * t); }
