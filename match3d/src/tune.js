// Makes the 3D match agree with the statistical model: if the model expects 1.8 goals, the team averages about 1.8 in the engine.
// Both lines were fitted on several hundred headless matches (tools/calibrate.mjs prints the check).
const BASE = { c: 0.345, home: 0.098, att: 0.053, def: -0.016, gk: -0.015 }, SLOPE = 0.36;
const OWN = { "4-3-3": -0.04, "4-2-3-1": 0.08, "3-4-2-1": 0.05, "4-4-2": -0.03, "3-5-2": -0.06 }, OPP = { "4-3-3": 0.06, "4-2-3-1": 0.06, "3-4-2-1": 0, "4-4-2": -0.13, "3-5-2": 0.01 }; // what each formation scores and concedes in the engine
const mean = (P, f) => { const q = P.filter((p) => f(p.slot.cat)); return q.reduce((a, p) => a + p.ovr, 0) / q.length; };
export function edges(lamHome, lamAway, home, away) {
  const e = (lam, us, them, h) => { const base = BASE.c + BASE.home * h + BASE.att * (mean(us.players, (c) => c === "MID" || c === "FWD") - 78) + BASE.def * (mean(them.players, (c) => c === "DEF") - 78) + BASE.gk * (mean(them.players, (c) => c === "GK") - 80) + (OWN[us.formation] ?? 0) + (OPP[them.formation] ?? 0); return Math.max(-2.6, Math.min(2.6, (Math.log(lam) - base) / SLOPE)); };
  return [e(lamHome, home, away, 1), e(lamAway, away, home, 0)];
}
