// Which key does what. The same finger always does the matching thing: J passes when you have the ball and wins it back when you do not.
import { firstTime, seen } from "./settings.js";
const K = (code, cap, label, act) => ({ code, cap, label, act }), RUN = K("ShiftLeft", "Shift", "Sprint", "sprint");
export const SCHEMES = {
  easy: { att: [K("KeyJ", "J", "Pass", "pass"), K("KeyK", "K", "Shoot", "shoot"), K("KeyL", "L", "Through", "through"), RUN], def: [K("KeyJ", "J", "Win ball", "win"), K("KeyK", "K", "Slide", "slide"), K("KeyL", "L", "Change player", "switch"), RUN] },
  full: { att: [K("KeyJ", "J", "Pass", "pass"), K("KeyK", "K", "Shoot", "shoot"), K("KeyI", "I", "Through", "through"), K("KeyL", "L", "Long ball", "lob"), K("KeyU", "U", "Placed shot", "finesse"), K("KeyE", "E", "Skill", "skill"), RUN], def: [K("KeyJ", "J", "Stay close", "contain"), K("KeyK", "K", "Tackle", "tackle"), K("KeyI", "I", "Call help", "second"), K("KeyL", "L", "Slide", "slide"), K("KeyQ", "Q", "Change player", "switch"), RUN] },
};
export const SAME = { Space: "KeyK", ShiftRight: "ShiftLeft" }, PADS = { 0: "KeyJ", 1: "KeyK", 2: "KeyL", 3: "KeyI", 4: "KeyQ", 5: "KeyU", 7: "ShiftLeft", 11: "KeyE" }; // a second key, and the buttons of a game controller
// Shown once each, at the moment they are useful. The match slows down until the visitor has tried it.
const TIPS = [
  ["move", null, "Arrow keys", "Move your player. He has the yellow ring.", (g, s) => s.live, (g) => Math.hypot(g.match.control.x, g.match.control.z) > 0.2],
  ["pass", "pass", "", "Point at a team-mate and tap to pass. The white ring shows who gets it.", (g, s) => s.own, 0],
  ["win", "win", "Hold ", "Your player runs to the ball and takes it.", (g, s) => s.foe, 0],
  ["shoot", "shoot", "Hold ", "The goal is close. Let go to shoot.", (g, s) => s.own && s.goal < 25, 0],
  ["switch", "switch", "", "Too far away? Take over the player nearest to the ball.", (g, s) => s.foe && s.far > 13, 0],
  ["sprint", "sprint", "Hold ", "Run faster. He gets tired, so do not hold it all the time.", (g, s) => s.own, 0],
];
export const coach = {
  /** draws the buttons for this moment and picks a tip */
  padHud() {
    const M = this.match, c = M.control, att = this.attacking(), list = SCHEMES[this.set.controls][att ? "att" : "def"], box = this.$(".txg-pad"), key = this.set.controls + att;
    if (this.padKey !== key) { this.padKey = key; box.className = `txg-pad ${att ? "att" : "def"} ${this.set.controls}`; box.innerHTML = `<b>${att ? "You have the ball" : "Win it back"}</b><div>${list.map((k) => `<button tabindex="-1" data-code="${k.code}" data-act="${k.act}"><kbd>${k.cap}</kbd><span>${k.label}</span></button>`).join("")}</div>`; }
    box.classList.toggle("off", !this.set.hints);
  },
  padPress() { const p = this.held ? this.power() : 0; this.$(".txg-pad").querySelectorAll("button").forEach((b) => { b.classList.toggle("dn", !!this.keys[b.dataset.code]); b.style.setProperty("--p", this.held?.k === b.dataset.act ? p : 0); }); },
  tips(dt) {
    const M = this.match, c = M.control, box = this.$(".txg-tip"), T = this.tip; if (!c?.player || !this.set.hints || this.cfg.test) return;
    if (T) { T.age += dt; const done = T.def[1] ? this.did === T.def[1] : T.def[5](this); if (done) firstTime("tip-" + T.def[0]); if (done || T.age > 7 || M.phase !== "live") { this.tip = null; this.tipWait = done ? 1.5 : 6; box.classList.remove("on"); } return; }
    this.did = null; if ((this.tipWait = (this.tipWait ?? 1) - dt) > 0 || this.speed > 1) return;
    const b = M.ball, p = c.player, s = { live: M.phase === "live" && !c.setPiece, own: b.owner === p && !p.act, foe: !!b.owner && b.owner.team !== c.team, goal: Math.hypot(52.5 * M.teams[c.team].side - p.x, p.z), far: Math.hypot(b.x - p.x, b.z - p.z) }, keys = SCHEMES[this.set.controls][this.attacking() ? "att" : "def"]; if (!s.live) return;
    for (const def of TIPS) { const k = def[1] && keys.find((x) => x.act === def[1]); if ((def[1] && !k) || seen("tip-" + def[0]) || !def[4](this, s)) continue; this.tip = { def, age: 0 }; box.innerHTML = `<strong>${def[1] ? def[2] : ""}<kbd>${k ? k.cap : def[2]}</kbd></strong><p>${def[3]}</p>`; box.classList.add("on"); return; }
  },
};
