// Makes the 3D match agree with the statistical model: if the model expects 1.8 goals, the team averages about 1.8 in the engine.
// Both lines were fitted on several hundred headless matches (tools/calibrate.mjs prints the check).
const BASE = { c: 0.197, home: 0.188, att: 0.0349, def: 0.0106, gk: -0.032 }, SLOPE = 0.34;
const mean = (P, f) => { const q = P.filter((p) => f(p.slot.cat)); return q.reduce((a, p) => a + p.ovr, 0) / q.length; };
export function edges(lamHome, lamAway, home, away) {
  const e = (lam, us, them, h) => { const base = BASE.c + BASE.home * h + BASE.att * (mean(us.players, (c) => c === "MID" || c === "FWD") - 78) + BASE.def * (mean(them.players, (c) => c === "DEF") - 78) + BASE.gk * (mean(them.players, (c) => c === "GK") - 80); return Math.max(-2.6, Math.min(2.6, (Math.log(lam) - base) / SLOPE)); };
  return [e(lamHome, home, away, 1), e(lamAway, away, home, 0)];
}
