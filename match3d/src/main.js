// Entry point used by index.html. Everything the page needs hangs off window.TXI.
import { Database, FORMATIONS, SHIRT, STYLES, engineTeam, assign } from "./squad.js";
import { Game, esc } from "./game.js";
import { renderReport, tips } from "./report.js";
import { mountDraft } from "./draft.js";
import { edges } from "./tune.js";
import { lookCode, saveLook, LOOK_KEYS, HAIR_NAMES, lookSwatch, clubKit } from "./looks.js";
import css from "./game.css"; import css2 from "./app.css";
const st = document.createElement("style"); st.textContent = css + css2; document.head.append(st);
const db = new Database(window.TXI_PLAYERS); let game = null;
function loadBodies() { if (window.TXI_BODY) return Promise.resolve(); return new Promise((ok, no) => { const s = document.createElement("script"); s.src = "assets/body3d.js"; s.onload = ok; s.onerror = () => no(new Error("The file assets/body3d.js is missing. Keep the assets folder next to index.html.")); document.head.append(s); }); }

/** o: {clubs, lineups, formations, lam, styles, side, minutes, time, homeKit} */
export async function play(root, reportEl, o, onExit) {
  leave(); reportEl.innerHTML = ""; const seed = o.seed ?? (Math.random() * 2 ** 31) | 0, T = [0, 1].map((i) => engineTeam(o.clubs[i], o.lineups[i], o.formations[i], { style: o.styles?.[i] })), e = edges(...o.lam, T[0], T[1]); T[0].edge = e[0]; T[1].edge = e[1];
  const cfg = { ...o, home: T[0], away: T[1], seed, onExit: () => { leave(); onExit?.(); }, onEnd: (m) => { renderReport(reportEl, m, cfg); reportEl.scrollIntoView({ behavior: "smooth", block: "start" }); } }; const g = (game = new Game(root, cfg));
  try { root.innerHTML = '<p class="txg-wait">Loading the 3D match</p>'; await loadBodies(); if (game === g) await g.start(); } catch (x) { console.error(x); g.dispose(); if (game === g) game = null; root.innerHTML = `<p class="txg-wait">${esc(x.message)}</p>`; } return g;
}
export function leave() { if (game) { game.dispose(); game = null; } }

const LAB = ["Pace", "Shooting", "Passing", "Dribbling", "Defending", "Physical"], GKL = ["Diving", "Handling", "Kicking", "Reflexes", "Speed", "Positioning"];
const MORE = [["Finishing", "fin"], ["Long shots", "lng"], ["Shot power", "shp"], ["Heading", "hea"], ["Crossing", "crs"], ["Vision", "vis"], ["Ball control", "ctl"], ["Agility", "agi"], ["Tackling", "tck"], ["Interceptions", "int"], ["Strength", "str"], ["Stamina", "sta"]];
/** full player card with an appearance editor */
export function playerCard(el, p) {
  const age = p.dob ? Math.floor((Date.now() - new Date(p.dob)) / 31557600000) : null, k = clubKit(p.club), stars = (n) => `<span role="img" aria-label="${n} out of 5">${"★".repeat(n)}<i>${"★".repeat(5 - n)}</i></span>`, bar = (n, v) => `<div class="ab"><span>${n}</span><div><i style="width:${v}%"></i></div><b>${v}</b></div>`;
  const draw = () => { const c = lookCode(p), seg = (key, i, label, name) => `<div class="lk"><span>${label}</span>${LOOK_KEYS[key].map((v) => `<button data-i="${i}" data-v="${v}" aria-pressed="${c[i] === v}" title="${name(v)}" ${key === "skin" || key === "colour" ? `style="background:${lookSwatch[v]}" aria-label="${name(v)}"` : ""}>${key === "skin" || key === "colour" ? "" : name(v)}</button>`).join("")}</div>`;
    el.innerHTML = `<div class="pc" style="--c:${k.shirt};--t:${k.trim}"><div class="hd"><div class="ov">${p.ovr}<small>${p.pos}</small></div><div><h3>${esc(p.full)}</h3><p>${esc(p.club)}${p.nat ? ` · ${esc(p.nat)}` : ""}${age ? ` · ${age}` : ""}${p.h ? ` · ${p.h} cm` : ""}</p></div></div>
    <dl><div><dt>Strong foot</dt><dd>${p.foot === "L" ? "Left" : "Right"}</dd></div><div><dt>Weak foot</dt><dd>${stars(p.wf)}</dd></div><div><dt>Skill moves</dt><dd>${stars(p.sm)}</dd></div>${p.alt.length ? `<div><dt>Also plays</dt><dd>${p.alt.join(", ")}</dd></div>` : ""}</dl>
    <div class="abs">${(p.pos === "GK" ? GKL : LAB).map((n, i) => bar(n, p.face[i])).join("")}</div>${p.styles.length ? `<h4>Play styles</h4><ul>${p.styles.map((s) => `<li><b>${esc(s.name)}${s.plus ? "+" : ""}</b> ${esc(s.text)}</li>`).join("")}</ul>` : ""}
    ${p.pos === "GK" ? "" : `<details><summary>Detailed attributes</summary><div class="abs">${MORE.map(([n, a]) => bar(n, p.a[a])).join("")}</div></details>`}
    <details><summary>Change how he looks in 3D</summary>${seg("skin", 0, "Skin", (v) => "Shade " + v)}${seg("hair", 1, "Hair", (v) => HAIR_NAMES[v])}${seg("colour", 2, "Colour", (v) => ({ k: "Black", d: "Dark brown", m: "Brown", y: "Blond", r: "Red", g: "Grey" })[v])}${seg("beard", 3, "Beard", (v) => ["None", "Stubble", "Full"][+v])}</details>${p.est ? '<p class="sub">Not in the ratings file yet. These numbers are the average for his position at this club.</p>' : ""}</div>`;
    el.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => { const a = lookCode(p).split(""); a[+b.dataset.i] = b.dataset.v; saveLook(p.id, a.join("")); draw(); el.querySelectorAll("details")[p.pos === "GK" ? 0 : 1].open = true; })); }; draw();
}
export { db, FORMATIONS, SHIRT, STYLES, assign, mountDraft, tips, esc };
