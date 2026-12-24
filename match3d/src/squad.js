// Clubs, players, formations and play styles: turns raw player rows into engine-ready teams.
export const FORMATIONS = {
  "4-3-3": { coords: [[8, 50], [25, 14], [22, 38], [22, 62], [25, 86], [46, 23], [42, 50], [46, 77], [70, 17], [75, 50], [70, 83]], labels: ["GK", "LB", "LCB", "RCB", "RB", "LCM", "CDM", "RCM", "LW", "ST", "RW"], cats: ["GK", "DEF", "DEF", "DEF", "DEF", "MID", "MID", "MID", "FWD", "FWD", "FWD"], links: [[1, 5], [2, 6], [3, 6], [4, 7], [5, 8], [6, 5], [6, 7], [6, 9], [5, 9], [7, 9], [7, 10]], shotMod: 0.6, defMod: 0.1 },
  "4-2-3-1": { coords: [[8, 50], [25, 14], [22, 38], [22, 62], [25, 86], [39, 35], [39, 65], [58, 17], [59, 50], [58, 83], [75, 50]], labels: ["GK", "LB", "LCB", "RCB", "RB", "LDM", "RDM", "LAM", "CAM", "RAM", "ST"], cats: ["GK", "DEF", "DEF", "DEF", "DEF", "MID", "MID", "MID", "MID", "MID", "FWD"], links: [[1, 5], [2, 5], [3, 6], [4, 6], [5, 6], [5, 7], [5, 8], [6, 8], [6, 9], [7, 10], [8, 10], [9, 10]], shotMod: 0.3, defMod: -0.15 },
  "3-4-2-1": { coords: [[8, 50], [22, 24], [20, 50], [22, 76], [42, 13], [40, 38], [40, 62], [42, 87], [60, 33], [60, 67], [75, 50]], labels: ["GK", "LCB", "CB", "RCB", "LWB", "LCM", "RCM", "RWB", "LAM", "RAM", "ST"], cats: ["GK", "DEF", "DEF", "DEF", "DEF", "MID", "MID", "MID", "MID", "MID", "FWD"], links: [[1, 4], [1, 5], [2, 5], [2, 6], [3, 6], [3, 7], [4, 8], [5, 8], [6, 9], [7, 9], [8, 10], [9, 10]], shotMod: 0.4, defMod: -0.2 },
  "4-4-2": { coords: [[8, 50], [24, 14], [22, 38], [22, 62], [24, 86], [46, 15], [44, 39], [44, 61], [46, 85], [72, 34], [72, 66]], labels: ["GK", "LB", "LCB", "RCB", "RB", "LM", "LCM", "RCM", "RM", "LS", "RS"], cats: ["GK", "DEF", "DEF", "DEF", "DEF", "MID", "MID", "MID", "MID", "FWD", "FWD"], links: [[1, 5], [2, 6], [3, 7], [4, 8], [5, 9], [6, 7], [6, 9], [7, 10], [8, 10], [9, 10]], shotMod: 0.1, defMod: -0.25 },
  "3-5-2": { coords: [[8, 50], [22, 24], [20, 50], [22, 76], [44, 13], [41, 34], [37, 50], [41, 66], [44, 87], [72, 34], [72, 66]], labels: ["GK", "LCB", "CB", "RCB", "LWB", "LCM", "CDM", "RCM", "RWB", "LS", "RS"], cats: ["GK", "DEF", "DEF", "DEF", "DEF", "MID", "MID", "MID", "MID", "FWD", "FWD"], links: [[1, 4], [2, 6], [3, 8], [6, 5], [6, 7], [4, 9], [5, 9], [7, 10], [8, 10], [9, 10]], shotMod: 0.2, defMod: -0.3 },
};
export const SHIRT = { GK: 1, RB: 2, RWB: 2, LB: 3, LWB: 3, LCB: 5, RCB: 4, CB: 6, CDM: 6, LDM: 6, RDM: 8, LCM: 8, RCM: 10, CAM: 10, LM: 11, RM: 7, LW: 11, RW: 7, LAM: 11, RAM: 7, ST: 9, LS: 9, RS: 14 };
const CAT = { GK: "GK", CB: "DEF", LB: "DEF", RB: "DEF", LWB: "DEF", RWB: "DEF", CDM: "MID", CM: "MID", CAM: "MID", LM: "MID", RM: "MID", LW: "FWD", RW: "FWD", ST: "FWD", CF: "FWD" };
// natural positions for every slot, best first
const NAT = { GK: ["GK"], LB: ["LB", "LWB"], RB: ["RB", "RWB"], LCB: ["CB"], RCB: ["CB"], CB: ["CB"], LWB: ["LWB", "LB", "LM"], RWB: ["RWB", "RB", "RM"], LCM: ["CM", "CDM", "CAM"], RCM: ["CM", "CAM", "CDM"], CDM: ["CDM", "CM"], LDM: ["CDM", "CM"], RDM: ["CM", "CDM"], CAM: ["CAM", "CM", "CF"], LAM: ["LM", "LW", "CAM"], RAM: ["RM", "RW", "CAM"], LM: ["LM", "LW"], RM: ["RM", "RW"], LW: ["LW", "LM"], RW: ["RW", "RM"], ST: ["ST", "CF"], LS: ["ST", "CF", "LW"], RS: ["ST", "CF", "RW"] };

// what each play style does, in plain words, and the attributes it lifts in the engine
export const STYLES = {
  "Finesse Shot": ["Bends shots into the corners", { crv: 6, fin: 2 }], "Low Driven Shot": ["Hard, low finishes", { fin: 3, shp: 3 }], "Power Shot": ["Strikes the ball very hard", { shp: 8 }], "Chip Shot": ["Lifts it over the keeper", { fin: 2, com: 3 }], "Precision Header": ["Dangerous in the air", { hea: 7 }], "Acrobatic": ["Volleys and awkward finishes", { fin: 2, agi: 3 }], "Gamechanger": ["Produces the unexpected finish", { fin: 3, crv: 4, com: 3 }], "Dead Ball": ["Set-piece specialist", { fk: 8, crs: 2, crv: 3 }],
  "Incisive Pass": ["Splits defences with through balls", { vis: 4, pas: 3 }], "Pinged Pass": ["Fast, accurate ground passes", { pas: 4, lpa: 2 }], "Long Ball Pass": ["Accurate over distance", { lpa: 7 }], "Tiki Taka": ["Quick one-touch passing", { pas: 4, ctl: 2 }], "Whipped Pass": ["Whips in dangerous crosses", { crs: 7 }], "Inventive": ["Creative, disguised passes", { vis: 5, crv: 2 }],
  "Jockey": ["Shepherds attackers well", { tck: 3, agi: 2 }], "Block": ["Gets in the way of shots", { int: 4 }], "Intercept": ["Reads and cuts out passes", { int: 6 }], "Anticipate": ["Wins the ball standing up", { tck: 5 }], "Slide Tackle": ["Clean, long slide tackles", { tck: 4 }], "Aerial Fortress": ["Dominates aerial duels", { hea: 4, jmp: 5 }],
  "Technical": ["Controlled dribbling at speed", { dri: 5 }], "Rapid": ["Very fast with the ball", { dri: 2, pac: 3 }], "First Touch": ["Kills the ball instantly", { ctl: 6 }], "Trickster": ["Beats defenders with skills", { dri: 5, agi: 2 }], "Press Proven": ["Keeps the ball under pressure", { com: 5, str: 2, ctl: 2 }], "Quick Step": ["Explosive first yards", { acc: 6 }], "Relentless": ["Does not tire", { sta: 8 }], "Long Throw": ["Launches throw-ins", {}], "Bruiser": ["Wins physical duels", { str: 6 }], "Enforcer": ["Strong shoulder-to-shoulder", { str: 5, tck: 2 }],
  "Far Throw": ["Starts attacks with long throws", { gkKic: 4 }], "Footwork": ["Saves with the feet", { gkRef: 4 }], "Cross Claimer": ["Comes for crosses", { gkPos: 5 }], "Rush Out": ["Quick off the line", { gkPos: 3, acc: 4 }], "Far Reach": ["Reaches the far corners", { gkDiv: 5 }], "Deflector": ["Pushes shots to safety", { gkDiv: 2, gkRef: 3 }],
};
export function parseStyles(s) { return s ? s.split(",").map((x) => x.trim()).filter(Boolean).map((x) => { const plus = x.endsWith("+"), name = plus ? x.slice(0, -1).trim() : x; return { name, plus, text: (STYLES[name] || ["Special ability"])[0] }; }) : []; }

export class Database {
  constructor(raw) {
    this.cols = raw.cols; this.xi = raw.xi; this.clubs = {}; this.byId = new Map();
    for (const [name, c] of Object.entries(raw.clubs)) {
      const players = c.players.map((r) => { const p = { id: r[0], name: r[1], full: r[2], pos: r[3], alt: r[4] ? r[4].split(" ") : [], nat: r[5], foot: r[6], wf: r[7], sm: r[8], dob: r[9], h: r[10], styles: parseStyles(r[11]), look: r[12], ovr: r[13], face: r[14], a: Object.fromEntries(raw.cols.map((k, i) => [k, r[15][i]])), est: !!r[16], club: name, cat: CAT[r[3]] || "MID" }; this.byId.set(p.id, p); return p; });
      this.clubs[name] = { name, league: c.league, players };
    }
  }
  leagueClubs(l) { return Object.values(this.clubs).filter((c) => c.league === l).map((c) => c.name).sort(); }
  /** the players who start: the real most-used XI for Premier League clubs, otherwise the best-rated balanced XI */
  lineup(club, formation) { const c = this.clubs[club], ids = this.xi[club], pool = ids && ids.length === 11 ? ids.map((i) => this.byId.get(i)) : c.players; return assign(pool, formation); }
}
export function slotScore(p, label) { // how well a player suits a slot, in rating points
  const n = NAT[label], i = n.indexOf(p.pos); if (label === "GK") return p.pos === "GK" ? 0 : -60; if (p.pos === "GK") return -60; let s; const alt = p.alt.findIndex((a) => n.includes(a));
  if (i === 0) s = 0; else if (i > 0) s = -1.5 * i; else if (alt >= 0) s = -2.5; else { const c = CAT[n[0]], d = Math.abs(["DEF", "MID", "FWD"].indexOf(c) - ["DEF", "MID", "FWD"].indexOf(p.cat)); s = -8 - 7 * d; }
  if (/^L/.test(label) && p.foot === "L") s += label === "LW" ? 0.2 : 0.8; if (/^R/.test(label) && p.foot === "R") s += label === "RW" ? 0.2 : 0.8; return s;
}
export function assign(pool, formation) {
  const lab = FORMATIONS[formation].labels, out = [], used = new Set(), val = (p, i) => p.ovr + slotScore(p, lab[i]) * 1.6;
  lab.forEach((l, i) => { let b = null; for (const p of pool) if (!used.has(p) && (!b || val(p, i) > val(b, i))) b = p; used.add(b); out.push(b); });
  for (let ch = true, n = 0; ch && n < 60; n++) { ch = false; for (let i = 0; i < 11; i++) { for (let j = i + 1; j < 11; j++) if (val(out[j], i) + val(out[i], j) > val(out[i], i) + val(out[j], j) + 1e-6) { [out[i], out[j]] = [out[j], out[i]]; ch = true; } for (const p of pool) if (!out.includes(p) && val(p, i) > val(out[i], i) + 1e-6) { out[i] = p; ch = true; } } }
  return out;
}
export function effective(p) { const a = { ...p.a }; for (const s of p.styles) { const b = (STYLES[s.name] || [0, {}])[1]; for (const k in b) a[k] = Math.min(99, a[k] + b[k] * (s.plus ? 1.6 : 1)); } return a; }
export function engineTeam(name, lineup, formation, opt = {}) {
  const F = FORMATIONS[formation], nums = new Set();
  return { name, formation, style: opt.style, edge: opt.edge || 0, players: lineup.map((p, i) => { let n = SHIRT[F.labels[i]]; while (nums.has(n)) n++; nums.add(n); return { id: p.id, name: p.name, full: p.full, num: n, pos: p.pos, cat: p.cat, foot: p.foot, wf: p.wf, h: p.h || 181, ovr: p.ovr, look: p.look, src: p, a: effective(p), slot: { px: F.coords[i][0], py: F.coords[i][1], cat: F.cats[i], label: F.labels[i] } }; }) };
}
