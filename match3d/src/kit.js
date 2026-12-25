// Paints a shirt / shorts / socks / boots texture. Colours only: no crests, sponsors or maker's marks.
import * as THREE from "three";
const W = 1024, H = 676;
const FRONT = [8, 14, 344, 404], BACK = [416, 40, 262, 380], SLEEVES = [[700, 118, 228, 142], [700, 278, 236, 142]], SHORTS = [0, 434, 790, 242];
const SOCK = [712, 2, 312, 106], BOOT = [804, 460, 205, 203];
export const luminance = (hex) => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
const fill = (g, c, [x, y, w, h]) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
/** the boots, unrolled: across = heel to toe, down = around the foot (0 and 1 under the sole, .5 on top) */
function paintBoots(g, a, b) {
  const [X, Y, w, h] = BOOT, x = (t) => X + t * w, y = (v) => Y + v * h; fill(g, a, [X - 8, Y - 8, w + 23, h + 16]); g.save(); g.beginPath(); g.rect(X - 8, Y - 8, w + 23, h + 16); g.clip();
  const gr = g.createLinearGradient(x(0), 0, x(1), 0); gr.addColorStop(0, b); gr.addColorStop(0.3, b); gr.addColorStop(0.62, a); g.globalAlpha = 0.85; g.fillStyle = gr; g.fillRect(X - 8, Y, w + 23, h); g.globalAlpha = 1; // the second colour fades in from the heel
  g.fillStyle = "rgba(0,0,0,.14)"; for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { g.beginPath(); g.ellipse(x(0.5 + i * 0.05), y(0.5 + s * (0.2 + 0.012 * i)), 1.6, 11, 0.5 * s, 0, 7); g.fill(); } // grip ribs on both sides
  fill(g, "rgba(0,0,0,.42)", [x(0.03), y(0.33), 0.4 * w, 0.34 * h]); fill(g, "rgba(0,0,0,.3)", [x(0.4), y(0.445), 0.24 * w, 0.11 * h]); // knitted collar and tongue
  g.strokeStyle = luminance(a) > 0.5 ? "#1a2036" : "#f4f6f8"; g.lineWidth = 2.4; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(x(0.43 + i * 0.036), y(0.44)); g.lineTo(x(0.445 + i * 0.036), y(0.56)); g.stroke(); }
  const sole = luminance(b) > 0.75 ? "#d6dae4" : b; for (const [v, d] of [[-0.05, 0.155], [0.895, 0.155]]) fill(g, sole, [X - 8, y(v), w + 23, d * h]); fill(g, "rgba(0,0,0,.25)", [X - 8, y(0.1), w + 23, 1.5]); fill(g, "rgba(0,0,0,.25)", [X - 8, y(0.893), w + 23, 1.5]); g.restore();
}
export function paintKit(k, name, number, ao) {
  const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
  fill(g, k.shirt, [0, 0, W, 434]);
  for (const [i, r] of [FRONT, BACK].entries()) {
    g.save(); g.beginPath(); g.rect(...r); g.clip(); const [x, y, w, h] = r, cx = i ? 548 : 180; g.fillStyle = k.trim;
    if (k.pattern === "stripes") for (let s = -4; s <= 4; s++) g.fillRect(cx + s * 46 - 11.5, y, 23, h);
    if (k.pattern === "pinstripes") for (let s = -8; s <= 8; s++) g.fillRect(cx + s * 22 - 1.5, y, 3, h);
    if (k.pattern === "hoops") for (let s = 0; s < 6; s++) g.fillRect(x, y + 40 + s * 64, w, 32);
    if (k.pattern === "halves") g.fillRect(cx, y, w, h);
    if (k.pattern === "sash") { g.translate(cx, y + h / 2); g.rotate(-0.7); g.fillRect(-400, -30, 800, 60); }
    if (k.pattern === "chest") g.fillRect(x, y + 130, w, 46);
    g.restore();
  }
  for (const s of SLEEVES) fill(g, k.sleeve || k.shirt, s);
  // soft vertical shading panel so plain shirts do not look flat
  const gr = g.createLinearGradient(0, 0, 0, 434); gr.addColorStop(0, "rgba(255,255,255,.07)"); gr.addColorStop(1, "rgba(0,0,0,.09)"); g.fillStyle = gr; g.fillRect(0, 0, W, 434);
  fill(g, k.shorts, SHORTS); fill(g, k.shorts, [0, 434, W, 242]);
  fill(g, k.socks, SOCK); fill(g, k.trim, [SOCK[0], SOCK[1] + 10, SOCK[2], 9]);
  const ink = k.ink || (luminance(k.shirt) > 0.55 ? "#111827" : "#ffffff"), edge = luminance(ink) > 0.5 ? "rgba(0,0,0,.45)" : "rgba(255,255,255,.55)";
  const text = (s, x, y, size, max, font = "800") => { g.font = `${font} ${size}px "TXI Display", "Arial Narrow", Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; const w = g.measureText(s).width, f = Math.min(1, max / w); g.save(); g.translate(x, y); g.scale(f, 1); if (k.pattern) { g.lineWidth = size * 0.12; g.strokeStyle = edge; g.lineJoin = "round"; g.strokeText(s, 0, 0); } g.fillStyle = ink; g.fillText(s, 0, 0); g.restore(); };
  if (name) text(name.toUpperCase(), 548, 122, 34, 158); if (number) { text(String(number), 548, 206, 122, 150); text(String(number), 180, 172, 58, 90); }
  if (ao) { g.globalCompositeOperation = "multiply"; g.drawImage(ao, 0, 0, W, H); g.globalCompositeOperation = "source-over"; }
  paintBoots(g, k.boots || "#f4f6f8", k.boots2 || "#111827");
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
