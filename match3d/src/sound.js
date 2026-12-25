// Every sound of the stadium is made here with code: crowd, songs, drums, clapping, rain, thunder, the ball and the whistle. No recordings.
const rnd = (a, b) => a + Math.random() * (b - a);
const SONGS = [ // [note in semitones above A2 or null, length in beats]: simple terrace tunes of our own
  [[7, 1], [7, 0.5], [9, 0.5], [7, 1], [4, 1], [0, 1], [4, 1], [7, 2]],
  [[0, 0.5], [0, 0.5], [4, 1], [7, 1], [4, 1], [5, 0.5], [4, 0.5], [2, 1], [0, 2]],
  [[7, 1.5], [5, 0.5], [4, 1], [5, 1], [7, 1.5], [9, 0.5], [7, 2]],
]; const CLAPS = [0, 1, 2, 2.5, 3, 4, 4.5, 5, 5.5, 6];
export class Sound {
  constructor() {
    this.muted = false; this.next = 9; this.ex = 0;
    try {
      const C = (this.c = new (window.AudioContext || window.webkitAudioContext)()), n = C.sampleRate * 4, G = (v, to) => { const g = C.createGain(); g.gain.value = v; g.connect(to); return g; };
      const buf = (len, f) => { const b = C.createBuffer(1, len, C.sampleRate), d = b.getChannelData(0); f(d); return b; }; this.white = buf(n, (d) => { for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; }); this.noise = buf(n, (d) => { let y = 0; for (let i = 0; i < n; i++) { y = y * 0.97 + (Math.random() * 2 - 1) * 0.12; d[i] = y; } });
      const press = C.createDynamicsCompressor(); press.threshold.value = -16; press.ratio.value = 5; press.connect(C.destination); this.out = G(0.6, press); const verb = C.createConvolver(), L = C.sampleRate * 2.4, ir = C.createBuffer(2, L, C.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / L) ** 3.2 * (i < 900 ? i / 900 : 1); } verb.buffer = ir; verb.connect(G(0.5, this.out)); this.hall = G(1, verb); this.hall.connect(this.out); // the echo of a full bowl
      const loop = (b, type, f, q, to) => { const s = C.createBufferSource(), F = C.createBiquadFilter(), g = G(0, to); s.buffer = b; s.loop = true; s.playbackRate.value = rnd(0.92, 1.08); F.type = type; F.frequency.value = f; F.Q.value = q; s.connect(F).connect(g); s.start(0, rnd(0, 3)); return { g: g.gain, f: F.frequency }; };
      this.bed = [[320, 0.7, 1], [640, 0.6, 0.8], [1250, 0.8, 0.34], [2600, 0.7, 0.12]].map(([f, q, v]) => ({ ...loop(this.noise, "bandpass", f, q, this.out), v, f0: f })); this.wet = [loop(this.white, "highpass", 2600, 0.3, this.out), loop(this.white, "bandpass", 900, 0.4, this.out), loop(this.noise, "lowpass", 240, 0.5, this.out)];
    } catch { this.c = null; }
  }
  /** called every frame. e: how excited the crowd is (0-1), rain: 0-1 */
  crowd(e, dt = 0.016, rain = 0) {
    if (!this.c) return; const t = this.c.currentTime; this.tick = (this.tick || 0) - dt; if (this.tick > 0) return; this.tick = 0.12; this.wave = (this.wave ?? 1) * 0.9 + rnd(0.75, 1.25) * 0.1;
    for (const b of this.bed) { b.g.setTargetAtTime(b.v * (0.34 + e * e * 1.7) * this.wave * rnd(0.92, 1.08), t, 0.25); b.f.setTargetAtTime(b.f0 * (1 + e * 0.35), t, 0.4); }
    this.wet[0].g.setTargetAtTime(rain * 0.032, t, 0.6); this.wet[1].g.setTargetAtTime(rain * rain * 0.046, t, 0.6); this.wet[2].g.setTargetAtTime(rain * rain * 0.3, t, 0.6);
    this.next -= 0.12; if (this.next < 0 && e < 0.55) { this.next = rnd(16, 34); Math.random() < 0.62 ? this.song() : this.claps(); }
  }
  // ---- building blocks
  burst(freq, q, vol, dur, type = "bandpass", o = {}) { if (!this.c) return; const C = this.c, s = C.createBufferSource(), f = C.createBiquadFilter(), g = C.createGain(), t = C.currentTime + (o.at || 0); s.buffer = o.white ? this.white : this.noise; f.type = type; f.frequency.setValueAtTime(freq, t); if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + dur); f.Q.value = q; g.gain.setValueAtTime(o.rise ? 0.0001 : vol, t); if (o.rise) g.gain.exponentialRampToValueAtTime(vol, t + o.rise); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); s.connect(f).connect(g).connect(o.hall ? this.hall : this.out); s.start(t, rnd(0, 2.5)); s.stop(t + dur + 0.05); }
  tone(freq, vol, at, dur, type = "sine", o = {}) { if (!this.c) return; const C = this.c, s = C.createOscillator(), g = C.createGain(), t = C.currentTime + at; s.type = type; s.frequency.setValueAtTime(freq, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide || dur)); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + (o.rise ?? 0.005)); o.hold ? (g.gain.setValueAtTime(vol, t + dur - Math.min(0.05, dur * 0.3)), g.gain.linearRampToValueAtTime(0.0001, t + dur)) : g.gain.exponentialRampToValueAtTime(0.0005, t + dur); s.connect(g).connect(o.hall ? this.hall : this.out); s.start(t); s.stop(t + dur + 0.05); return s; }
  /** many throats on one note. notes: [Hz, start, length, Hz at the end] */
  choir(notes, vol = 0.05, voices = 9, open = 1) {
    if (!this.c) return; const C = this.c, t0 = C.currentTime + 0.05, bus = C.createGain(); bus.gain.value = vol; const F = [[open ? 720 : 430, 4], [open ? 1180 : 780, 6], [2600, 5]].map(([f, q], i) => { const b = C.createBiquadFilter(); b.type = "bandpass"; b.frequency.value = f; b.Q.value = q; const g = C.createGain(); g.gain.value = [1, 0.6, 0.2][i]; b.connect(g).connect(bus); return b; }); bus.connect(this.hall); let end = 0;
    for (let v = 0; v < voices; v++) { const o = C.createOscillator(), g = C.createGain(), det = rnd(-28, 28), late = rnd(0, 0.07), oct = v % 4 === 3 ? 2 : 1; o.type = "sawtooth"; o.detune.value = det; g.gain.value = 0; for (const [f, s, d, f2] of notes) { const a = t0 + s + late; o.frequency.setValueAtTime(f * oct, a); if (f2) o.frequency.linearRampToValueAtTime(f2 * oct, a + d); g.gain.setTargetAtTime(1 / oct, a, 0.04); g.gain.setTargetAtTime(0, a + d * 0.86, 0.05); end = Math.max(end, s + d); } o.connect(g); F.forEach((b) => g.connect(b)); o.start(t0); o.stop(t0 + end + 0.5); }
  }
  hands(at, vol = 0.2) { for (let i = 0; i < 9; i++) this.burst(rnd(1100, 2100), 1.4, vol * rnd(0.4, 1), 0.07, "bandpass", { at: at + rnd(0, 0.045), white: true, hall: i < 3 }); }
  drum(at, vol = 0.5) { this.tone(118, vol, at, 0.34, "sine", { to: 52, glide: 0.12, hall: true }); this.burst(300, 0.7, vol * 0.4, 0.06, "lowpass", { at }); }
  song() { const S = SONGS[(Math.random() * SONGS.length) | 0], b = rnd(0.4, 0.48), key = 110 * 2 ** (((Math.random() * 5) | 0) / 12); for (let k = 0; k < 2; k++) { let at = k * 8 * b; const N = S.map(([n, l]) => { const r = [key * 2 ** (n / 12), at, l * b]; at += l * b; return r; }); this.choir(N, 0.085, 10, k); } for (let i = 0; i < 16; i += 2) this.drum(i * b + 0.05, 0.3); for (let i = 1; i < 16; i += 2) this.hands(i * b + 0.05, 0.16); }
  claps() { const b = 0.36; for (let k = 0; k < 2; k++) CLAPS.forEach((c) => { this.hands((k * 8 + c) * b, 0.16); if (c % 2 === 0) this.drum((k * 8 + c) * b, 0.34); }); this.choir([[147, 16 * b * 0.98, 0.7, 131]], 0.07, 9); }
  // ---- what happens on the pitch
  kick(v) { const k = Math.min(1, v / 28); this.tone(170 + 60 * k, 0.7 + 0.9 * k, 0, 0.13, "sine", { to: 58, glide: 0.06 }); this.burst(1500 + 1400 * k, 0.8, 0.3 + 0.7 * k, 0.03, "bandpass", { white: true }); this.burst(260, 0.7, 0.7 + 1.2 * k, 0.09, "lowpass"); }
  net() { this.burst(3200, 0.6, 1, 0.34, "bandpass", { white: true, to: 1500 }); this.burst(700, 0.7, 1.2, 0.2); }
  post() { for (const [f, v, d] of [[523, 0.3, 0.9], [1289, 0.16, 0.6], [2417, 0.1, 0.35], [3810, 0.05, 0.2]]) this.tone(f, v, 0, d, "sine", { hall: true }); this.burst(900, 1, 0.5, 0.05); }
  whistle(n) { const k = Math.max(1, Math.round(n)); for (let i = 0; i < k; i++) { const d = n < 1 ? 0.24 : i === k - 1 ? 0.75 : 0.26, at = i * 0.42; for (let t = 0; t < d; t += 0.028) this.tone(t * 71 % 2 < 1 ? 2920 : 3110, 0.11, at + t, 0.034, "sine", { hold: true, rise: 0.004 }); this.tone(2980, 0.06, at, d, "triangle", { hold: true, hall: true }); this.burst(3000, 5, 0.05, d, "bandpass", { at, white: true }); } }
  goal() { this.burst(620, 0.4, 2.4, 4.6, "bandpass", { rise: 0.35, to: 900, hall: true }); this.burst(1700, 0.5, 0.7, 3.8, "bandpass", { rise: 0.3, white: false }); this.choir([[196, 0, 1.4, 294], [294, 1.4, 1.6, 262]], 0.16, 14); for (let i = 0; i < 9; i++) this.drum(1.6 + i * 0.4, 0.5); for (let i = 0; i < 18; i++) this.hands(1.8 + i * 0.2, 0.12); this.next = rnd(6, 9); }
  ooh() { this.choir([[233, 0, 0.32, 262], [262, 0.32, 0.75, 165]], 0.11, 13, 0); this.burst(520, 0.6, 1.1, 1.1, "bandpass", { rise: 0.12, hall: true }); }
  boo() { this.choir([[124, 0, 1.7, 112]], 0.12, 14, 0); this.burst(260, 0.6, 0.9, 1.8, "bandpass", { rise: 0.3 }); }
  thunder() { const at = rnd(0.5, 1.8); this.burst(900, 0.4, 0.5, 0.35, "lowpass", { at, to: 200 }); this.burst(150, 0.5, 2.6, 4.2, "lowpass", { at: at + 0.08, to: 45, hall: true }); this.burst(80, 0.7, 2, 3.4, "lowpass", { at: at + 0.9 }); }
  /** the short piece under the stadium tour: a low chord that opens up, and a drum on every new picture */
  overture(cuts) { if (!this.c) return; const end = cuts.at(-1); for (const [f, at] of [[55, 0], [82.4, 0], [110, cuts[1] || 0], [130.8, cuts[1] || 0], [164.8, cuts[2] || 0], [196, cuts[3] || 0]]) for (const d of [-1, 1]) this.tone(f * (1 + d * 0.003), 0.045, at, end - at + 0.8, "sawtooth", { rise: 1.2, hall: true }); cuts.forEach((c, i) => { this.drum(c, 0.8); this.drum(c + 0.16, 0.45); if (i) this.burst(4200, 0.5, 0.3, 0.9, "highpass", { at: c, white: true, hall: true }); }); this.burst(1800, 0.6, 0.3, 1.4, "bandpass", { at: end - 1.4, rise: 1.3, white: true }); }
  toggle() { this.muted = !this.muted; if (this.c) this.out.gain.value = this.muted ? 0 : 0.6; return this.muted; } stop() { this.c?.close?.(); }
}
