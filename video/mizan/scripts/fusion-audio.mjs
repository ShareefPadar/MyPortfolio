// The Mizan film's sound, synthesised here on the picture's beats (128.6 BPM; a beat is 28 frames). Nothing to license. node scripts/fusion-audio.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
const T = { slot: 28, slots: 76, fps: 60 }, SR = 48000, SL = T.slot / T.fps, LEN = T.slots * SL, N = Math.round(LEN * SR);
const L = new Float64Array(N), Rr = new Float64Array(N), SL_L = new Float64Array(N), SL_R = new Float64Array(N); // dry, and a short room send
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const { sin, exp, PI, cos, tanh, min, max } = Math;
/** add a generated voice at slot s: fn(t) → sample. Tails wrap round, so the loop has no seam. */
function put(s, dur, g, fn, pan = 0, room = 0) { const i0 = Math.round(s * SL * SR), n = Math.round(dur * SR), l = cos((pan + 1) * PI / 4) * 1.41, r = sin((pan + 1) * PI / 4) * 1.41;
  for (let i = 0; i < n; i++) { const v = fn(i / SR) * g * min(1, (n - i) / 200), k = (((i0 + i) % N) + N) % N; L[k] += v * l; Rr[k] += v * r; SL_L[k] += v * l * room; SL_R[k] += v * r * room; } }
const hpn = () => { let p = 0; return () => { const x = rnd(), y = x - p; p = x; return y * 0.7; }; };
const bpn = (f, q) => { const w = 2 * PI * f / SR, a = sin(w) / (2 * q), c = cos(w); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return () => { const x = rnd(), y = (a * x - a * x2 + 2 * c * y1 - (1 - a) * y2) / (1 + a); x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; };
const kick = (s, g = .8) => { let ph = 0; put(s, .32, g, t => { ph += 2 * PI * (48 + 150 * exp(-t * 38)) / SR; return tanh(1.6 * sin(ph)) * exp(-t * 10) + rnd() * exp(-t * 700) * .25; }); };
const clap = (s, g = .5, pan = 0) => { const n = bpn(1500, .9); put(s, .26, g * 2.4, t => n() * (exp(-((t % .011) * 220)) * (t < .033 ? 1 : 0) + (t >= .022 ? exp(-(t - .022) * 24) : 0)), pan, .35); };
const wood = (s, f, g = .4, pan = 0) => put(s, .12, g, t => sin(2 * PI * f * t) * exp(-t * 55) + .5 * sin(2 * PI * f * 2.71 * t) * exp(-t * 90) + rnd() * exp(-t * 900) * .3, pan, .25);
const tom = (s, f, g = .6, pan = 0) => { let ph = 0; put(s, .4, g, t => { ph += 2 * PI * f * (1 + .7 * exp(-t * 30)) / SR; return sin(ph) * exp(-t * 9) + rnd() * exp(-t * 300) * .15; }, pan, .3); };
const hat = (s, g = .16, d = 90, pan = .25) => { const n = hpn(); put(s, d < 40 ? .25 : .07, g, t => n() * exp(-t * d), pan); };
const bass = (s, m, len = .9, g = .42) => { const f = 440 * 2 ** ((m - 69) / 12); put(s, len * SL, g, t => tanh(2.2 * (sin(2 * PI * f * t) + .4 * sin(4 * PI * f * t) + .2 * sin(6 * PI * f * t))) * min(1, t / .004) * exp(-t * 3)); };
const stab = (s, notes, g = .1, d = 7) => notes.forEach((m, i) => { const f = 440 * 2 ** ((m - 69) / 12); put(s, 1.2, g, t => { let v = 0; for (let k = 1; k < 7; k++) v += sin(2 * PI * f * k * t) / k * exp(-t * (d + k * 3)); return v * min(1, t / .003); }, (i - 1) * .35, .5); });
const click = (s, f = 2400, g = .3, pan = 0) => put(s, .03, g, t => sin(2 * PI * f * t) * exp(-t * 220) + rnd() * exp(-t * 500) * .6, pan);
const boom = (s, g = .9) => { let ph = 0; put(s, 1.4, g, t => { ph += 2 * PI * (36 + 60 * exp(-t * 12)) / SR; return tanh(1.8 * sin(ph)) * exp(-t * 3.4); }, 0, .3); clap(s, .5); };


const hz = m => 440 * 2 ** ((m - 69) / 12);
const key = (s, m, g = .16, pan = 0, d = 3.2) => { const f = hz(m); put(s, 1.8, g, t => (sin(2 * PI * f * t + 1.1 * exp(-t * 9) * sin(2 * PI * f * 2 * t)) * exp(-t * d) + .22 * sin(2 * PI * f * 4 * t) * exp(-t * 14)) * min(1, t / .003), pan, .5); };
const pad = (s, len, notes, g = .035) => notes.forEach((m, i) => { const f = hz(m), D = len * SL; for (const dt of [-.6, .6]) put(s, D + .8, g, t => (sin(2 * PI * (f + dt) * t) + .3 * sin(4 * PI * (f + dt) * t) + .12 * sin(6 * PI * (f - dt) * t)) * min(1, t / .5) * (t > D ? max(0, 1 - (t - D) / .8) : 1), (i % 2 ? .5 : -.5) + dt * .3, .4); });
const low = (s, m, len = 1, g = .3) => { const f = hz(m); put(s, len * SL, g, t => tanh(1.4 * (sin(2 * PI * f * t) + .25 * sin(4 * PI * f * t))) * min(1, t / .008) * exp(-t * 2.2)); };
const soft = (s, g = .5) => { let ph = 0; put(s, .26, g, t => { ph += 2 * PI * (46 + 70 * exp(-t * 42)) / SR; return sin(ph) * exp(-t * 13); }); };
const rim = (s, g = .16, pan = .15) => { const n = bpn(2100, 2.2); put(s, .12, g * 3, t => n() * exp(-t * 48) + .25 * sin(2 * PI * 1650 * t) * exp(-t * 90), pan, .4); };
const air = (s, len, g = .1, f0 = 500, f1 = 2600) => { const D = len * SL; let y = 0, z = 0; put(s, D, g, t => { const q = t / D, f = f0 + (f1 - f0) * sin(PI * q), a = 1 - exp(-2 * PI * f / SR); y += a * (rnd() - y); z += a * .25 * (y - z); return (y - z) * sin(PI * q) ** 2 * 1.6; }, 0, .3); };
const ui = (s, up = 1, g = .34) => { click(s, up ? 1900 : 1300, g); click(s + .1, up ? 2700 : 1700, g * .6); };


// harmony
const CH = [[8, 4, [53, 60, 64, 67], 29], [12, 4, [50, 60, 64, 65], 26], [16, 4, [46, 57, 60, 65], 34], [20, 4, [48, 58, 62, 65], 36], [24, 6, [53, 60, 64, 67], 29], [30, 3, [50, 57, 60, 65], 38], [33, 3, [46, 57, 62, 65], 34], [36, 3, [48, 58, 62, 67], 36], [39, 3, [50, 57, 60, 65], 38], [42, 4, [46, 57, 62, 65], 34],
  [46, 2.5, [48, 58, 62, 67], 36], [48.5, 7, [46, 53, 60, 65], 34], [56, 3, [53, 60, 64, 69], 29], [59, 3, [50, 60, 65, 69], 38], [62, 4, [46, 58, 61, 65], 34], [71.2, 4, [53, 60, 65, 69], 29]];
for (const [s, l, n, r] of CH) { pad(s, l, n, .032); if (s < 71 && s !== 48.5) { low(s, r + 12, 1.4, .34); if (l >= 3) low(s + 1.5, r + 12, .7, .26); if (l >= 4) low(s + 2.5, r + 12, .9, .26); } }
const tune = (s, ns, g = .1) => ns.forEach(([d, m], i) => key(s + d, m, g, i % 2 ? .3 : -.3));
tune(9.4, [[0, 72], [.75, 76], [1.5, 79]]); tune(12.5, [[0, 74], [.75, 77], [1.5, 81], [2.5, 79]]); tune(16.5, [[0, 70], [.75, 74], [1.5, 77], [2.5, 74]]); tune(25.25, [[0, 84], [.75, 79], [1.5, 76], [2.25, 79], [3, 72]], .08);
tune(46.25, [[0, 72], [.5, 74], [1, 77], [1.5, 79]]); [56, 59, 62].forEach((s, i) => tune(s, [[0, 72], [.5, 76], [1, 79], [1.5, 81], [2.25, 79], [2.5, 76]].map(([d, m]) => [d, m + [0, 2, -2][i]]), .12));
// the words: a hit each, bigger on the last one, as in the first cut
[196, 220, 247].forEach((f, i) => { tom(i, f * .6, .62, (i - 1) * .25); wood(i, f * 3, .28); }); boom(3, .85); clap(3, .4); wood(3.06, 1150, .22);
air(4.7, .95, .2, 300, 2800); boom(5.5, .4); kick(5.9, .7); wood(5.9, 700, .3); kick(6.9, .85); clap(6.9, .5); { const n = bpn(2600, .5); put(7.2, .85 * SL, .3, t => n() * (t / (.85 * SL)) ** 2); } boom(8.1, .35); air(8, 1.3, .14, 300, 1800);
// craft, quiet: ticks, clicks, a soft pulse
for (let i = 0; i < 12; i++) click(9.2 + i * .1, 2500 + i * 60, .07, -.4 + i * .06); air(10.8, 1.5, .1); for (let i = 0; i < 10; i++) click(12.4 + i * .08, 3300, .05, -.6 + i * .12); ui(13.8, 1, .22); [0, 1, 2, 3].forEach(i => click(14.4 + i * .22, 1800 + i * 200, .22, -.4 + i * .25));
for (let s = 10; s < 21; s++) { if (s % 2 === 0) soft(s, .42); else if (s > 12) rim(s, .14); if (s > 12) hat(s + .5, .05, 110); }
[0, 1, 2].forEach(i => { tom(17.2 + i * .33, 98 * 1.26 ** i, .3, (i - 1) * .4); wood(17.2 + i * .33, 440 * 2 ** (i * 4 / 12), .2, (i - 1) * .4); click(18.3 + i * .25, 2400, .18, (i - 1) * .4); });
// states: three floods, one beat each
air(20.9, .9, .18, 300, 2400); kick(22, .85); clap(22, .45); kick(23, .95); boom(23, .55); clap(23, .5); air(24, .85, .12, 300, 1600); ui(24.85, 1, .3); click(25.2, 2300, .22); for (let i = 0; i < 6; i++) click(26.75 + i * .21, 2900, .07, i % 2 ? .3 : -.3); wood(28.05, 300, .18); for (let s = 25; s < 29; s++) { soft(s, .4); hat(s + .5, .06, 110); }
// word, then the thing itself: kick under the word, a hit when it arrives, a click when it works
const TOP = [74, 76, 77, 79, 81], act = [31.65, 34.6, 37.85, 41, 43.7];
[30, 33, 36, 39, 42].forEach((s, i) => { air(s - .5, .55, .1, 500, 2600); kick(s, .9); tom(s, 110 * 2 ** ([0, 3, 5, 7, 10][i] / 12), .5); wood(s + .02, 1150, .2); clap(s + 1, .42); air(s + 1.05, .7, .1, 400, 2200); key(s + 1.65, TOP[i], .16); kick(s + 1.5, .5); clap(s + 2, .3); [0, .5, 1, 1.5, 2, 2.5].forEach(d => hat(s + d + .25, .06, 110, d % 1 ? .3 : -.3)); if (i < 4) ui(act[i], i !== 3, .4); });
for (let i = 0; i < 12; i++) click(43.7 + i / 8, 1500 + (i * 397) % 700, .18, -.2 + i * .035); kick(45, .7); clap(45, .35);
// lay them on top: the drums step away, one low note when four lines become one
[0, 1, 2].forEach(i => wood(46.4 + i * .22, 392 * 2 ** (i * 5 / 12), .2, (i - 1) * .3)); kick(46, .8); clap(47, .35); kick(48, .7); air(48.5, 1.5, .2, 250, 1800); boom(49.95, .5); key(50, 65, .17); key(50.05, 77, .1); [[52.1, 65], [52.35, 69], [52.6, 72]].forEach(([s, m]) => { key(s, m, .16); click(s, 2300, .18); });
for (let i = 0; i < 12; i++) clap(54.5 + i * .125, .06 + i * .02, i % 2 ? .3 : -.3); air(54.3, 1.7, .22, 400, 3200);
// the form: full groove
boom(56, .75); for (let s = 56; s < 65; s++) { if (s % 2 === 0) kick(s, .82); else clap(s, .42); hat(s + .5, .13); hat(s + .25, .05, 100, -.3); hat(s + .75, .05, 100, -.3); } stab(56, [65, 69, 72], .08); stab(59, [65, 69, 74], .08); stab(62, [61, 65, 70], .08);
ui(58.6, 0, .45); air(58.8, 1.1, .16, 400, 2400); ui(61.9, 1, .45); boom(62, .5); air(61.95, 1.2, .18, 200, 1300); ui(64.8, 0, .5); air(65.1, 1, .24, 300, 3000);
// last words, then the name rings into the loop
boom(66.2, .5); tom(66.3, 118, .6); wood(66.3, 660, .3); kick(67.2, .9); clap(67.2, .5); tom(68.7, 132, .6); wood(68.7, 740, .3); boom(69.6, .7); clap(69.6, .55); clap(70.6, .25); clap(70.9, .35); boom(71.2, .8); stab(71.2, [53, 65, 69, 72], .13, 1.8); [53, 60, 65, 69, 72, 77].forEach((m, i) => key(71.25 + i * .09, m, .15, (i - 2.5) * .2, 1.2)); air(75.1, .9, .14, 300, 1400);

// a small room, then level
const taps = [[.011, .5], [.019, .42], [.031, .34], [.047, .26], [.069, .19], [.097, .13]];
for (const [d, g] of taps) { const k = Math.round(d * SR); for (let i = 0; i < N; i++) { const j = (i + k) % N; L[j] += SL_R[i] * g * .55; Rr[j] += SL_L[i] * g * .55; } }
let pk = 0; for (let i = 0; i < N; i++) { L[i] = tanh(L[i] * .85); Rr[i] = tanh(Rr[i] * .85); pk = max(pk, Math.abs(L[i]), Math.abs(Rr[i])); }
const b = Buffer.alloc(44 + N * 4); b.write('RIFF', 0); b.writeUInt32LE(36 + N * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { b.writeInt16LE(Math.round(L[i] / pk * 29000), 44 + i * 4); b.writeInt16LE(Math.round(Rr[i] / pk * 29000), 46 + i * 4); }
mkdirSync('public/audio', { recursive: true }); writeFileSync('public/audio/mizan-fusion.wav', b); console.log(LEN.toFixed(2), 's');
