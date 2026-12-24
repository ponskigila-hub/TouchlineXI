import fs from "node:fs"; import { Match } from "../src/engine.js"; import { Database, engineTeam } from "../src/squad.js"; import { edges } from "../src/tune.js"; import { Worker, isMainThread, workerData, parentPort } from "node:worker_threads";
// Compares the 3D engine with the statistical model over many headless matches: node tools/calibrate.mjs 400
globalThis.window = {}; (0, eval)(fs.readFileSync(new URL("../../assets/players.js", import.meta.url), "utf8")); const db = new Database(window.TXI_PLAYERS), team = (n, f, o = {}) => engineTeam(n, db.lineup(n, f), f, o);
const B = JSON.parse(fs.readFileSync(new URL("../../ml/model_bundle.json", import.meta.url))), M = B.model, T = B.teams;
export function lam(h, a) { const H = T[h].features, A = T[a].features, v = [H.elo - A.elo, H.ppg_5 - A.ppg_5, H.gf_5 - A.gf_5, A.ga_5 - H.ga_5, H.sot_5 - A.sot_5, A.sot_conc_5 - H.sot_conc_5, H.shots_5 - A.shots_5, H.corners_5 - A.corners_5, H.fouls_5 - A.fouls_5, H.home_ppg - A.away_ppg], z = v.map((x, i) => (x - M.scaler_mean[i]) / M.scaler_scale[i]); let e = M.pois_home_intercept, f = M.pois_away_intercept; z.forEach((q, i) => { e += M.pois_home_coef[i] * q; f += M.pois_away_coef[i] * q; }); return [Math.exp(e), Math.exp(f)]; }
const N = +process.argv[2] || 200;
if (isMainThread) {
  const W = 2, out = []; let done = 0; for (let w = 0; w < W; w++) new Worker(new URL(import.meta.url), { workerData: { w, W, N }, argv: process.argv.slice(2) }).on("message", (m) => { out.push(...m); if (++done === W) report(out); });
} else {
  const { w, W, N } = workerData, clubs = db.leagueClubs("England"), res = [];
  for (let i = w; i < N; i += W) { const h = clubs[i % 20], a = clubs[(i + 1 + (((i / 20) | 0) % 19)) % 20], [lh, la] = lam(h, a), [eh, ea] = edges(lh, la, team(h, "4-3-3"), team(a, "4-2-3-1")), m = new Match({ home: team(h, "4-3-3", { edge: eh }), away: team(a, "4-2-3-1", { edge: ea }), seed: 5000 + i }).finish(); res.push({ lh, la, s: m.score, xg: m.teams[0].stats.xg + m.teams[1].stats.xg }); }
  parentPort.postMessage(res);
}
function report(r) {
  const mean = (f) => r.reduce((a, x) => a + f(x), 0) / r.length, xs = r.flatMap((x) => [[x.lh, x.s[0]], [x.la, x.s[1]]]).sort((a, b) => a[0] - b[0]);
  console.log(`goals per match, engine ${mean((x) => x.s[0]).toFixed(2)}-${mean((x) => x.s[1]).toFixed(2)}, model ${mean((x) => x.lh).toFixed(2)}-${mean((x) => x.la).toFixed(2)}; engine xG ${mean((x) => x.xg).toFixed(2)}`);
  for (let i = 0; i < 5; i++) { const s = xs.slice((i * xs.length) / 5, ((i + 1) * xs.length) / 5), m = (k) => (s.reduce((a, x) => a + x[k], 0) / s.length).toFixed(2); console.log(`model expects ${m(0)} goals -> engine averages ${m(1)}`); }
}
