// node --test : plays full matches without graphics and checks the rules of the world on every step.
import test from "node:test"; import assert from "node:assert/strict"; import fs from "node:fs";
import { Match, L, W, GW, GH, GD, POST, BR } from "../src/engine.js"; import { Database, FORMATIONS, assign, engineTeam } from "../src/squad.js"; import { season, strength } from "../src/draft.js"; import { liveOdds } from "../src/game.js";
globalThis.window = {}; (0, eval)(fs.readFileSync(new URL("../../assets/players.js", import.meta.url), "utf8")); const db = new Database(window.TXI_PLAYERS);
const team = (n, f) => engineTeam(n, db.lineup(n, f), f), FX = [["Arsenal", "Man City", "4-3-3", "4-2-3-1"], ["Ipswich", "Liverpool", "3-5-2", "4-4-2"], ["Inter", "Bayern München", "3-4-2-1", "4-3-3"], ["Hull", "FC Barcelona", "4-4-2", "4-3-3"]];
test("nobody runs through a post, a net or another player, and the ball never passes through the frame", () => {
  let overlap = 0, posts = 0;
  FX.forEach(([h, a, fh, fa], i) => { const m = new Match({ home: team(h, fh), away: team(a, fa), seed: 40 + i }); let n = 0;
    while (m.phase !== "over" && n++ < 60000) { m.step(); m.outbox.length = 0; const b = m.ball; assert.ok(Number.isFinite(b.x + b.y + b.z), "ball position"); assert.ok(b.y >= BR - 1e-6 && Math.abs(b.x) < L + 5 && Math.abs(b.z) < W + 5, "ball stays in the arena");
      for (const s of [-1, 1]) for (const z of [-GW, GW]) if (!b.owner && b.y < GH && Math.hypot(b.x - s * L, b.z - z) < POST + BR - 0.03) posts++;
      for (const p of m.all) { assert.ok(Number.isFinite(p.x + p.z + p.yaw), p.name); for (const s of [-1, 1]) for (const z of [-GW, GW]) assert.ok(Math.hypot(p.x - s * L, p.z - z) > 0.31, `${p.name} inside a post`);
        const u = Math.abs(p.x), d = Math.abs(p.z); if (!p.inGoal && u > L + 0.05 && u < L + GD - 0.05) assert.ok(d > GW + 0.2, `${p.name} walked through the net (${p.x.toFixed(2)}, ${p.z.toFixed(2)})`); }
      for (let q = 0; q < 22; q++) for (let r = q + 1; r < 22; r++) if (Math.hypot(m.all[q].x - m.all[r].x, m.all[q].z - m.all[r].z) < 0.5) overlap++; }
    assert.equal(m.phase, "over"); assert.deepEqual(m.score, [0, 1].map((t) => m.events.filter((e) => e.type === "goal" && e.team === t).length)); assert.equal(m.all.reduce((x, p) => x + p.st.goals, 0) + m.events.filter((e) => e.type === "goal" && e.own).length, m.score[0] + m.score[1]); });
  assert.ok(posts < 5, `ball inside a post on ${posts} steps`); assert.ok(overlap < 40, `players overlapped on ${overlap} pair-steps`);
});
test("the same seed gives the same match", () => { const run = () => new Match({ home: team("Leeds", "4-3-3"), away: team("Everton", "4-4-2"), seed: 9 }).finish(), a = run(), b = run(); assert.deepEqual(a.score, b.score); assert.equal(a.shots.length, b.shots.length); assert.equal(a.ball.x, b.ball.x); });
test("every club fields a legal team in every formation", () => { for (const c of Object.keys(db.clubs)) for (const f of Object.keys(FORMATIONS)) { const x = db.lineup(c, f); assert.equal(new Set(x).size, 11, c); assert.equal(x[0].pos, "GK", c); assert.equal(x.filter((p) => p.pos === "GK").length, 1, c); } });
test("season table adds up", () => { const T = db.leagueClubs("England").map((n) => ({ name: n, ...strength(db.lineup(n, "4-3-3"), "4-3-3") })), R = season(T); assert.equal(R.games.length, 38); const s = (k) => R.table.reduce((a, t) => a + t[k], 0); assert.equal(s("gf"), s("ga")); assert.equal(s("w"), s("l")); for (const t of R.table) assert.ok(t.w + t.d + t.l === 38 && t.pts === 3 * t.w + t.d); });
test("live odds start at the model's percentages and end at the score", () => { const p = [0.5, 0.28, 0.22]; liveOdds([1.7, 1.2], [0, 0], 0, p).forEach((x, i) => assert.ok(Math.abs(x - p[i]) < 1e-6)); assert.ok(liveOdds([1.7, 1.2], [1, 2], 1, p)[2] > 0.99); });
