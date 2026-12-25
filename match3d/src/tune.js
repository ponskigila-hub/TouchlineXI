// Makes the 3D match agree with the statistical model: if the model expects 1.8 goals, the team averages about 1.8 in the engine.
// Both lines were fitted on several hundred headless matches (tools/calibrate.mjs prints the check).
const BASE = { c: 0.545, home: 0.17, att: 0.049, def: -0.013, gk: -0.02 }, SLOPE = 0.36;
const OWN = { "4-3-3": 0.008, "4-2-3-1": 0.11, "3-4-2-1": 0.015, "4-4-2": -0.078, "3-5-2": -0.056 }, OPP = { "4-3-3": 0.035, "4-2-3-1": 0.072, "3-4-2-1": -0.053, "4-4-2": -0.116, "3-5-2": 0.063 }; // what each formation scores and concedes in the engine
const mean = (P, f) => { const q = P.filter((p) => f(p.slot.cat)); return q.reduce((a, p) => a + p.ovr, 0) / q.length; };
export function edges(lamHome, lamAway, home, away) {
  const e = (lam, us, them, h) => { const base = BASE.c + BASE.home * h + BASE.att * (mean(us.players, (c) => c === "MID" || c === "FWD") - 78) + BASE.def * (mean(them.players, (c) => c === "DEF") - 78) + BASE.gk * (mean(them.players, (c) => c === "GK") - 80) + (OWN[us.formation] ?? 0) + (OPP[them.formation] ?? 0); return Math.max(-2.6, Math.min(2.6, (Math.log(lam) - base) / SLOPE)); };
  return [e(lamHome, home, away, 1), e(lamAway, away, home, 0)];
}
