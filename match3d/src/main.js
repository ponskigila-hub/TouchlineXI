// Entry point used by index.html. Everything the page needs hangs off window.TXI.
import { Database, FORMATIONS, SHIRT, STYLES, engineTeam, assign } from "./squad.js";
import { Game, esc, liveOdds } from "./game.js";
import { renderReport, tips } from "./report.js";
import { mountDraft } from "./draft.js";
import { edges } from "./tune.js";
import { clubKit, matchKits, kitColour, inkOn, paint } from "./looks.js";
import { openPlayer } from "./overview.js";
import { studio } from "./studio.js";
import { openHelp } from "./help.js";
import { firstTime } from "./settings.js";
const db = new Database(window.TXI_PLAYERS); let game = null;
function loadBodies() { if (window.TXI_BODY) return Promise.resolve(); return new Promise((ok, no) => { const s = document.createElement("script"); s.src = "assets/body3d.js"; s.onload = ok; s.onerror = () => no(new Error("The file assets/body3d.js is missing. Keep the assets folder next to index.html.")); document.head.append(s); }); }

/** o: {clubs, lineups, formations, lam, styles, side, minutes, level, time, homeKit}. A longer match has more chances, so finishing is turned down to keep the score realistic */
export async function play(root, reportEl, o, onExit) {
  leave(); reportEl.innerHTML = ""; paint(o.clubs[0], o.clubs[1], o.homeKit); const seed = o.seed ?? (Math.random() * 2 ** 31) | 0, T = [0, 1].map((i) => engineTeam(o.clubs[i], o.lineups[i], o.formations[i], { style: o.styles?.[i] })), len = Math.log((o.minutes || 6) / 6), e = edges(...o.lam, T[0], T[1]).map((x) => x - len / 0.36); T[0].edge = e[0]; T[1].edge = e[1];
  const cfg = { ...o, home: T[0], away: T[1], seed, onExit: () => { leave(); onExit?.(); }, onEnd: (m) => renderReport(reportEl, m, cfg), toReport: () => reportEl.scrollIntoView({ behavior: "smooth", block: "start" }), onAgain: () => play(root, reportEl, o, onExit) }; const g = (game = new Game(root, cfg));
  try { root.innerHTML = '<p class="txg-wait">Loading the 3D match</p>'; await loadBodies(); if (game === g) await g.start(); } catch (x) { console.error(x); g.dispose(); if (game === g) game = null; root.innerHTML = `<p class="txg-wait">${esc(x.message)}</p>`; } return g;
}
export function leave() { if (game) { game.dispose(); game = null; } }

/** draws one player of each side into the two canvases of the poster. The bodies are loaded when the page is idle */
let posterRun = 0;
export async function poster(items) { const run = ++posterRun; items.forEach((x) => x.canvas.classList.remove("on")); try { await loadBodies(); const S = await studio(); if (run !== posterRun || document.querySelector("dialog.ply[open]")) return;
  for (const [i, { canvas: c, p, num, kit }] of items.entries()) { const h = c.clientHeight, q = Math.min(devicePixelRatio || 1, 1.5), H = Math.round(h * q), W = Math.round(H * 0.56); S.look = i ? -0.35 : 0.35; S.dress(p, num, kit); S.pose(6.5, i ? 0.62 : 0.12); S.draw(W, H, i ? 0.62 : -0.62, { fill: 1.16, y: 0.9, sun: 14 }); c.width = W; c.height = H; c.getContext("2d").drawImage(S.el, 0, 0); c.classList.add("on"); await new Promise((r) => setTimeout(r)); if (run !== posterRun) return; } } catch (e) { console.warn("No 3D poster:", e.message); } }
export const showPlayer = (o) => openPlayer({ db, bodies: loadBodies, ...o });
export { openHelp, firstTime, db, FORMATIONS, SHIRT, STYLES, assign, mountDraft, tips, esc, liveOdds, paint, inkOn, clubKit, matchKits, kitColour };
