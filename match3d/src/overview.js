// The player overview: who he is, what he is good at compared with others in his position, and how he looks on the pitch.
import { esc } from "./game.js";
import { studio } from "./studio.js";
import { clubKit, kitColour, lookCode, saveLook, LOOK_KEYS, HAIR_NAMES, lookSwatch, inkOn } from "./looks.js";
import { tips } from "./report.js";

const FACE = ["Pace", "Shooting", "Passing", "Dribbling", "Defending", "Physical"], FACE_GK = ["Diving", "Handling", "Kicking", "Reflexes", "Speed", "Positioning"];
const GROUPS = { Pace: { acc: "Acceleration", pac: "Sprint speed" }, Shooting: { fin: "Finishing", pos: "Movement in the box", shp: "Shot power", lng: "Long shots", pen: "Penalties" }, Passing: { pas: "Short passing", lpa: "Long passing", vis: "Vision", crs: "Crossing", crv: "Curve", fk: "Free kicks" }, Dribbling: { dri: "Dribbling", ctl: "Ball control", agi: "Agility", bal: "Balance", rea: "Reactions", com: "Composure" }, Defending: { tck: "Tackling", int: "Interceptions", awr: "Awareness", hea: "Heading" }, Physical: { str: "Strength", sta: "Stamina", jmp: "Jumping", agg: "Aggression" } };
const GROUPS_GK = { Goalkeeping: { gkDiv: "Diving", gkHan: "Handling", gkRef: "Reflexes", gkPos: "Positioning", gkKic: "Kicking" }, "With the ball": { pas: "Short passing", lpa: "Long passing", ctl: "Ball control", com: "Composure" }, Physical: { acc: "Acceleration", jmp: "Jumping", str: "Strength", rea: "Reactions" } };
const POS = { GK: "goalkeepers", CB: "centre-backs", LB: "full-backs", RB: "full-backs", LWB: "full-backs", RWB: "full-backs", CDM: "holding midfielders", CM: "central midfielders", CAM: "attacking midfielders", LM: "wide players", RM: "wide players", LW: "wide players", RW: "wide players", ST: "strikers", CF: "strikers" };
export const SLOT = { GK: "Goalkeeper", LB: "Left-back", RB: "Right-back", CB: "Centre-back", LCB: "Left centre-back", RCB: "Right centre-back", LWB: "Left wing-back", RWB: "Right wing-back", CDM: "Holding midfielder", LDM: "Holding midfielder, left", RDM: "Holding midfielder, right", CM: "Central midfielder", LCM: "Central midfielder, left", RCM: "Central midfielder, right", CAM: "Attacking midfielder", LAM: "Attacking midfielder, left", RAM: "Attacking midfielder, right", LM: "Left midfielder", RM: "Right midfielder", LW: "Left winger", RW: "Right winger", ST: "Striker", LS: "Striker, left", RS: "Striker, right", CF: "Second striker" };

/** everyone who plays in the same kind of position, for the averages and the ranking */
const peers = (db, p) => [...db.byId.values()].filter((q) => POS[q.pos] === POS[p.pos] && db.clubs[q.club].league === db.clubs[p.club].league);
/** 0-100: the share of those players he is better than */
export function better(list, value, of) { const o = list.length - 1; return o < 1 ? 50 : Math.round((100 * list.filter((q) => of(q) < value).length) / o); }

function radar(names, a, b) {
  const R = 92, P = (v, i, r = R) => { const t = (i / 6) * 2 * Math.PI - Math.PI / 2; return [(Math.cos(t) * r * v) / 100, (Math.sin(t) * r * v) / 100]; }, poly = (v) => v.map((x, i) => P(x, i).map((q) => q.toFixed(1)).join()).join(" ");
  return `<svg viewBox="-150 -118 300 236" role="img" aria-label="Six main ratings">${[25, 50, 75, 100].map((v) => `<polygon points="${poly(Array(6).fill(v))}" class="g"/>`).join("")}${b ? `<polygon points="${poly(b)}" class="b"/>` : ""}<polygon points="${poly(a)}" class="a"/>${names.map((n, i) => { const [x, y] = P(100, i, R + 13); return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${Math.abs(x) < 5 ? "middle" : x > 0 ? "start" : "end"}">${n}</text>`; }).join("")}</svg>`;
}

/** o: {db, list: [{p, slot, num, kit}], i, clubs?, onSwap(i, j), onLook()} */
export function openPlayer(o) {
  let i = o.i, other = null, turn = 0.55, act = "stand", raf = 0, live = true, st = null, last = 0, drag = null; const d = document.createElement("dialog"); d.className = "ply"; document.body.append(d); const $ = (s) => d.querySelector(s);
  const close = () => d.close(); d.onclose = () => { live = false; cancelAnimationFrame(raf); d.remove(); }; d.onclick = (e) => { if (e.target === d) close(); };
  d.onkeydown = (e) => { if (/SELECT|INPUT/.test(e.target.tagName)) return; if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
  const go = (k) => { i = (i + k + o.list.length) % o.list.length; other = null; draw(); dress(); };
  const stars = (n, l) => `<span role="img" aria-label="${n} out of 5">${"★".repeat(n)}<i>${"★".repeat(5 - n)}</i></span>`;
  function draw(keep) {
    const { p, slot, kit } = o.list[i], k = kit || clubKit(p.club), gk = p.pos === "GK", G = gk ? GROUPS_GK : GROUPS, names = gk ? FACE_GK : FACE, L = peers(o.db, p), avg = (a) => L.reduce((x, q) => x + q.a[a], 0) / L.length, age = p.dob ? Math.floor((Date.now() - new Date(p.dob)) / 31557600000) : null, c = kitColour(k), cmp = other && o.db.byId.get(other), top = keep ? $(".ply-r").scrollTop : 0;
    const all = Object.values(G).flatMap(Object.entries).map(([a, n]) => ({ n, v: p.a[a], b: better(L, p.a[a], (q) => q.a[a]) })), best = [...all].sort((x, y) => y.b - x.b || y.v - x.v), code = lookCode(p);
    const seg = (key, at, label, name) => { const sw = key === "skin" || key === "colour"; return `<div class="lk"><span>${label}</span>${LOOK_KEYS[key].map((v) => `<button data-look="${at}" data-v="${v}" aria-pressed="${code[at] === v}" ${sw ? `class="sw" style="background:${lookSwatch[v]}" aria-label="${name(v)}"` : ""}>${sw ? "" : name(v)}</button>`).join("")}</div>`; };
    d.setAttribute("aria-label", p.full); d.style.cssText = `--c:${c};--ct:${inkOn(c)}`;
    d.innerHTML = `<div class="ply-l"><div class="ply-n" aria-hidden="true">${esc(p.name)}</div><div class="ply-v"><p>Loading him in 3D</p></div>
      <div class="ply-o"><b>${p.ovr}</b><span>${p.pos}</span></div><div class="ply-m">${[["stand", "Stand"], ["run", "Run"], ["kick", gk ? "Goal kick" : "Shoot"]].map(([a, n]) => `<button data-act="${a}" aria-pressed="${a === act}">${n}</button>`).join("")}<small>Drag to turn him</small></div></div>
    <div class="ply-r" tabindex="-1"><nav><button data-go="-1" aria-label="Previous player">←</button><button data-go="1" aria-label="Next player">→</button><span>${i + 1} of ${o.list.length}</span><button data-close aria-label="Close">Close</button></nav>
      <h2>${esc(p.full)}</h2><p class="who">${esc(p.club)}, ${SLOT[p.pos].toLowerCase()}${slot && !SLOT[slot].startsWith(SLOT[p.pos]) && !SLOT[slot].endsWith(SLOT[p.pos].toLowerCase()) ? `. Plays here as ${SLOT[slot].toLowerCase()}` : ""}</p>
      <dl class="facts">${[["Age", age], ["Height", p.h && `${p.h} cm`], ["Country", p.nat && esc(p.nat)], ["Strong foot", p.foot === "L" ? "Left" : "Right"], ["Weak foot", stars(p.wf)], ["Skill moves", stars(p.sm)], ["Also plays", p.alt.map((a) => SLOT[a] || a).join(", ")]].filter((x) => x[1]).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
      <div class="six6">${names.map((n, q) => `<div><b>${p.face[q]}</b>${n}</div>`).join("")}</div>
      <div class="cmp"><div>${radar(names, p.face, cmp?.face)}</div><div><h3>For the coach</h3><p><b>Use him for:</b> ${best.slice(0, 3).map((x) => x.n.toLowerCase()).join(", ")}. ${best[0].b > 99 ? `No other ${POS[p.pos].replace(/s$/, "")} in his league is better at ${best[0].n.toLowerCase()}` : `He is better at ${best[0].n.toLowerCase()} than ${best[0].b}% of the ${POS[p.pos]} in his league`}.</p><p><b>Be careful with:</b> ${best.slice(-3).reverse().map((x) => x.n.toLowerCase()).join(", ")}.</p>
        <label>Compare with <select data-cmp><option value="">Nobody</option>${o.list.filter((x) => (x.p.pos === "GK") === gk && x.p !== p).map((x) => `<option value="${x.p.id}" ${other === x.p.id ? "selected" : ""}>${esc(x.p.name)} (${x.p.club})</option>`).join("")}</select></label>${o.onSwap ? `<label>Swap places with <select data-swap><option value="">Choose a team-mate</option>${o.list.map((x, q) => (q === i || x.side !== o.list[i].side ? "" : `<option value="${q}">${esc(x.p.name)}, ${x.slot}</option>`)).join("")}</select></label>` : ""}</div></div>
      ${p.styles.length ? `<h3>Play styles</h3><ul class="psl">${p.styles.map((s) => `<li class="${s.plus ? "plus" : ""}"><b>${esc(s.name)}${s.plus ? "+" : ""}</b>${esc(s.text)}</li>`).join("")}</ul>` : ""}
      <h3>All ratings</h3><p class="note">The line on each bar is the average of ${L.length} ${POS[p.pos]} in his league.${cmp ? ` The second number is ${esc(cmp.name)}.` : ""}</p>
      <div class="grp">${Object.entries(G).map(([g, A]) => `<section><h4>${g}</h4>${Object.entries(A).map(([a, n]) => `<div class="ab" data-tip="Better than ${better(L, p.a[a], (q) => q.a[a])}% of ${POS[p.pos]} in his league"><span>${n}</span><b>${p.a[a]}</b>${cmp ? `<em class="${cmp.a[a] > p.a[a] ? "up" : ""}">${cmp.a[a]}</em>` : ""}<div><i style="width:${p.a[a]}%"></i><u style="left:${avg(a).toFixed(1)}%"></u></div></div>`).join("")}</section>`).join("")}</div>
      <details ${keep ? "open" : ""}><summary>Change how he looks in 3D</summary>${seg("skin", 0, "Skin", (v) => "Shade " + v)}${seg("hair", 1, "Hair", (v) => HAIR_NAMES[v])}${seg("colour", 2, "Hair colour", (v) => ({ k: "Black", d: "Dark brown", m: "Brown", y: "Blond", r: "Red", g: "Grey" })[v])}${seg("beard", 3, "Beard", (v) => ["None", "Stubble", "Full"][+v])}</details>
      ${p.est ? '<p class="note">He is not in the ratings file yet. These numbers are the average for his position at this club.</p>' : ""}</div>`;
    $(".ply-r").scrollTop = top; if (st) mount(); tips(d, d);
    d.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => go(+b.dataset.go))); $("[data-close]").onclick = close; $("[data-cmp]").onchange = (e) => { other = e.target.value || null; draw(); $("[data-cmp]").focus(); };
    if (o.onSwap) $("[data-swap]").onchange = (e) => { const j = +e.target.value; close(); o.onSwap(i, j); };
    d.querySelectorAll("[data-act]").forEach((b) => (b.onclick = () => { act = b.dataset.act; d.querySelectorAll("[data-act]").forEach((x) => x.setAttribute("aria-pressed", x === b)); if (st) { st.m.stop(0.1); if (act === "kick") { kick(); } } }));
    d.querySelectorAll("[data-look]").forEach((b) => (b.onclick = () => { const a = lookCode(p).split(""); a[+b.dataset.look] = b.dataset.v; saveLook(p.id, a.join("")); draw(true); dress(); o.onLook?.(); }));
  }
  const kick = () => { const c = st.kit.clips.kickD.contact / 30; st.m.play("kickD", { from: Math.max(0, c - 0.55), to: c + 0.4, rate: 0.9, fadeIn: 0.15, hold: 0.1, fadeOut: 0.4 }); };
  function mount() { const v = $(".ply-v"); v.replaceChildren(st.el); st.el.style.cssText = ""; v.onpointerdown = (e) => { drag = { x: e.clientX, t: turn }; v.setPointerCapture(e.pointerId); }; v.onpointermove = (e) => { if (drag) turn = drag.t + (e.clientX - drag.x) * 0.01; }; v.onpointerup = v.onpointercancel = () => (drag = null); }
  function dress() { if (!st) return; const { p, num, kit } = o.list[i]; st.look = 0; st.dress(p, num, kit); }
  const loop = (t) => { if (!live) return; raf = requestAnimationFrame(loop); const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t; const v = $(".ply-v"), q = Math.min(devicePixelRatio || 1, 1.5); st.step(dt, act === "run" ? 6 : 0); if (v.clientWidth) st.draw(Math.round(v.clientWidth * q), Math.round(v.clientHeight * q), turn); };
  draw(); d.showModal(); $(".ply-r").focus({ preventScroll: true });
  o.bodies().then(studio).then((s) => { if (!live) return; st = s; mount(); dress(); raf = requestAnimationFrame(loop); }).catch((e) => { console.error(e); const v = $(".ply-v p"); if (v) v.textContent = "3D is not available in this browser. All his numbers are on the right."; });
  return d;
}
