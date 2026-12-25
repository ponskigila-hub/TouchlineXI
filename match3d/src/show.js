// The television part of a match: the tour of the stadium before kick-off, replays of the goals, and the page of results after the final whistle.
import * as THREE from "three";
import { L, W } from "./engine.js";
import { playerRating } from "./stats.js";
const lerp = (a, b, k) => a + (b - a) * k, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ease = (k) => k * k * (3 - 2 * k), esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const SKIES = { clear: "Clear", cloudy: "Cloudy", light: "Light rain", heavy: "Heavy rain", auto: "Changing" };
const LEN = [3.8, 3, 2.7, 2.7, 1.7], HOUR = { day: "Afternoon", sunset: "Sunset", night: "Night" };

export const show = {
  // ------------------------------------------------------------ before kick-off
  startTour() {
    const M = this.match, star = M.teams.map((T) => [...T.players].filter((p) => !p.gk).sort((a, b) => b.ovr - a.ovr)[0]); this.intro = { t: 0, i: -1, star }; this.$(".txg-view").classList.add("tour"); this.sound.overture(LEN.reduce((a, l) => [...a, a.at(-1) + l], [0]));
  },
  endTour() { if (!this.intro) return; this.intro = null; const v = this.$(".txg-view"); v.classList.remove("tour"); for (const m of this.actors) m.root.visible = true; this.$(".txg-tour").innerHTML = ""; this.wipe(); this.snap(); this.opening(); },
  tourMove(dt) {
    const I = this.intro, c = this.camera, box = this.$(".txg-tour"); I.t += dt; let t = I.t, i = 0; while (i < LEN.length && t > LEN[i]) t -= LEN[i++]; if (i >= LEN.length) { this.endTour(); return; } const k = t / LEN[i], e = ease(k), P = this.camP, T = this.camT;
    if (i !== I.i) { I.i = i; if (i) this.wipe(); const s = I.star[i - 2]; for (const m of this.actors) m.root.visible = !s || m === s.model || m.root.position.distanceTo(s.model.root.position) > 4; const f = this.cfg; box.innerHTML = i === 0 ? `<div class="tr-t"><em>${HOUR[f.time] || ""}, ${(SKIES[f.weather] || "Clear").toLowerCase()}</em><strong>${esc(f.clubs[0])}<i>v</i>${esc(f.clubs[1])}</strong></div>` : s ? `<div class="tr-p" style="--c:${this.colours[s.team]}"><b>${s.ovr}</b><div><em>Player to watch</em><strong>${esc(s.name)}</strong><span>${esc(this.match.teams[s.team].name)}</span></div></div>` : ""; }
    if (i === 0) { P.set(lerp(47, 20, k), lerp(9.5, 5.5, e), lerp(29, 24, k)); T.set(lerp(-14, -22, k), lerp(4.5, 3.6, e), lerp(-22, -20, k)); c.fov = 46; } // inside the ground from the first second
    else if (i === 1) { P.set(lerp(-34, -14, k), lerp(0.7, 1.5, e), lerp(25, 21, k)); T.set(lerp(-6, 14, k), lerp(3.4, 2.2, e), -26); c.fov = 40; }
    else if (i < 4) { const p = I.star[i - 2], q = p.model.root.position, a = p.yaw + lerp(-0.75, -0.25, k), d = lerp(3.3, 2.5, e); P.set(q.x + Math.cos(a) * d, 1.35, q.z + Math.sin(a) * d); T.set(q.x - Math.sin(a) * 0.35, lerp(1.1, 1.3, e), q.z + Math.cos(a) * 0.35); c.fov = 32; }
    else { P.set(0, lerp(3, 17, e), lerp(20, W + 27, e)); T.set(0, 0.8, lerp(-4, -1, e)); c.fov = lerp(40, 16.5, e); }
    c.position.copy(P); c.lookAt(T); c.updateProjectionMatrix(); this.fov = c.fov;
  },

  // ------------------------------------------------------------ replays: the poses of the last seconds, kept for every goal
  record(dt) {
    this.clock = (this.clock || 0) + dt; if (this.clipT > 0 && (this.clipT -= dt) <= 0) { const F = this.rec; this.rec = []; if (F.length > 40) { this.clips.push({ F, goal: this.goalAt, sd: this.goalSd, e: this.goalE }); if (this.clips.length > 8) this.clips.shift(); } return; }
    if ((this.match.phase !== "live" && !(this.clipT > 0)) || this.clock - (this.rec.at(-1)?.t ?? -1) < 0.02) return;
    const n = this.models.length, F = this.rec.length > 230 ? this.rec.shift() : { b: [0, 0, 0], q: [0, 0, 0, 1], p: new Float32Array(n * 3), m: this.models.map((m) => new Float32Array(m.skel.boneMatrices.length)) }; F.t = this.clock; F.b[0] = this.bx; F.b[1] = this.by; F.b[2] = this.bz; this.stadium.ball.quaternion.toArray(F.q);
    for (let i = 0; i < n; i++) { const m = this.models[i], r = m.root; F.p[i * 3] = r.position.x; F.p[i * 3 + 1] = r.position.z; F.p[i * 3 + 2] = r.rotation.y; F.m[i].set(m.skel.boneMatrices); } this.rec.push(F);
  },
  /** list: goals to show one after the other. First at almost normal speed from the side, then slowly from behind the goal */
  startReplay(list = this.clips.slice(-1), then) {
    if (this.dead || this.replay || !list.length) return; this.endCine(); this.cardT = 0; this.$(".txg-goal").classList.remove("on"); this.$(".txg-view").classList.add("rp"); this.replay = { list: [...list], part: -1, then }; this.nextPart(); this.$(".txg-replay").hidden = false;
  },
  nextPart() { const R = this.replay; if (++R.part > 1) { R.part = 0; R.list.shift(); if (!R.list.length) { this.endReplay(); return; } } const c = R.list[0], a = c.F[0].t, z = c.F.at(-1).t; R.t = Math.max(a, c.goal - (R.part ? 1 : 2.8)); R.end = Math.min(z, c.goal + (R.part ? 0.62 : 0.4)); R.rate = R.part ? 0.34 : 0.9; this.$(".txg-replay").innerHTML = `REPLAY <b>${esc(c.e.p.name)} ${c.e.min}'</b> <small>press any key to skip</small>`; this.wipe(); },
  endReplay() { const R = this.replay; if (!R) return; this.replay = null; this.$(".txg-replay").hidden = true; this.$(".txg-view").classList.remove("rp"); this.wipe(); this.models.forEach((m) => (m.root.visible = true)); this.snap(); R.then?.(); },
  drawReplay(dt) {
    const R = this.replay, C = R.list[0]; R.t += dt * R.rate; if (R.t >= R.end) { this.nextPart(); if (!this.replay) return; return this.drawReplay(0); } let i = 0; while (i < C.F.length - 2 && C.F[i + 1].t <= R.t) i++; const A = C.F[i], B = C.F[i + 1], u = clamp((R.t - A.t) / (B.t - A.t || 1), 0, 1), b = A.b.map((v, k) => lerp(v, B.b[k], u)), turn = (x, y) => x + (((((y - x) % 6.2832) + 9.4248) % 6.2832) - 3.1416) * u;
    this.models.forEach((m, k) => { const o = k * 3, r = m.root; r.position.set(lerp(A.p[o], B.p[o], u), 0, lerp(A.p[o + 1], B.p[o + 1], u)); r.rotation.y = turn(A.p[o + 2], B.p[o + 2]); const M = m.skel.boneMatrices, a = A.m[k], c = B.m[k]; for (let q = 0; q < M.length; q++) M[q] = a[q] + (c[q] - a[q]) * u; });
    this.stadium.ball.quaternion.fromArray(A.q); const c = this.camera, x = b[0]; if (R.part) { c.position.set(C.sd * (L + 6.8), 2.7, clamp(b[2] * 0.4, -5, 5) + 4.6); c.lookAt(lerp(x, C.sd * L, 0.25), 1.1, b[2]); c.fov = 38; } else { c.position.set(lerp(x, C.sd * 38, 0.5), 3, clamp(b[2] + 13, 6, 32)); c.lookAt(x, 0.9, b[2]); c.fov = 32; } c.updateProjectionMatrix();
    for (const m of this.models) { const o = m.root.position; m.root.visible = (o.x - c.position.x) ** 2 + (o.z - c.position.z) ** 2 > 7; m.tag.visible = false; }
    this.stadium.update(dt, this.tmpB.set(...b), { x: clamp(x, -36, 36), z: clamp(b[2] * 0.6, -14, 14) }, c, this.actors); this.lods(); for (const o of [this.ring, this.ring2, this.passArrow, this.aimDot]) o.visible = false; this.names([]); this.sound.crowd(0.4, dt, this.stadium.air.rain); this.post.render(this.scene, c, 1, this.stadium.air.lamps);
  },

  // ------------------------------------------------------------ after the final whistle
  fullTime() {
    const M = this.match, c = this.cfg.clubs, [a, b] = M.teams.map((T) => T.stats), poss = M.teams[0].poss / Math.max(1, M.teams[0].poss + M.teams[1].poss), best = M.all.map((p) => ({ p, r: playerRating(p, M.score[1 - p.team]) })).sort((x, y) => y.r - x.r)[0], box = this.$(".txg-ft"), pc = (x, y) => Math.round((100 * x) / Math.max(1, y)), goals = (i) => M.events.filter((e) => e.type === "goal" && e.team === i).map((e) => `<li>${esc(e.p.name)} ${e.min}'${e.own ? " (own goal)" : ""}</li>`).join("");
    const rows = [["Possession", Math.round(poss * 100), 100 - Math.round(poss * 100), "%"], ["Shots", a.shots, b.shots], ["On target", a.sot, b.sot], ["Passes that arrived", pc(a.passOk, a.pass), pc(b.passOk, b.pass), "%"], ["Tackles won", a.tackles, b.tackles], ["Saves", a.saves, b.saves], ["Corners", a.corners, b.corners], ["Fouls", a.fouls, b.fouls], ["Yellow cards", a.yellow, b.yellow], ...(a.red + b.red ? [["Red cards", a.red, b.red]] : [])], s = best.p.st;
    box.innerHTML = `<header><div><strong>${esc(c[0])}</strong><ul>${goals(0)}</ul></div><b><em>Full time</em>${M.score[0]}-${M.score[1]}</b><div><strong>${esc(c[1])}</strong><ul>${goals(1)}</ul></div></header>
      <div class="ft-b"><section class="ft-m" style="--c:${this.colours[best.p.team]}"><div class="gc-c"><b>${best.r.toFixed(1)}</b><small>${esc(best.p.pos || best.p.label)}</small><canvas width="300" height="370"></canvas></div><em>Player of the match</em><strong>${esc(best.p.name)}</strong><p>${best.p.gk ? `${s.saves} saves` : [[s.goals, "goal"], [s.assists, "assist"], [s.tackles, "tackle"], [s.key, "key pass"]].filter((x) => x[0]).slice(0, 3).map(([n, t]) => `${n} ${t}${n > 1 ? (t === "key pass" ? "es" : "s") : ""}`).join(", ")}</p></section>
      <section class="ft-s">${rows.map(([n, x, y, u = ""]) => `<div><b class="${x > y ? "w" : ""}">${x}${u}</b><span>${n}</span><b class="${y > x ? "w" : ""}">${y}${u}</b><p><i style="flex:${x + 0.001}"></i><i style="flex:${y + 0.001}"></i></p></div>`).join("")}</section></div>
      <footer>${this.clips.length ? `<button data-goals>Watch the goals</button>` : ""}<button class="go" data-report>Full report</button><button data-again>Play again</button><button data-leave>Leave</button></footer>`;
    const open = () => { box.classList.add("on"); this.$(".txg-view").classList.add("ftv"); box.querySelector("[data-report]").focus({ preventScroll: true }); }; this.shootPortrait(best.p, box.querySelector("canvas")); open();
    const on = (q, f) => { const b = box.querySelector(q); if (b) b.onclick = f; }, out = (f) => () => { if (document.fullscreenElement) document.exitFullscreen(); setTimeout(f, document.fullscreenElement ? 150 : 0); };
    on("[data-goals]", () => { box.classList.remove("on"); this.$(".txg-view").classList.remove("ftv"); this.startReplay(this.clips, open); }); on("[data-report]", out(() => this.cfg.toReport?.())); on("[data-again]", () => this.cfg.onAgain?.()); on("[data-leave]", out(() => this.cfg.onExit?.()));
  },
};
