// The Mizan film. A word lands on the beat; its coral full stop is the shape,
// and the shape grows into the thing the word names. 128.6 BPM: one beat is 28 frames at 60 fps.
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Audio, Easing, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion';
import { Box, Build, C, Corners, Cursor, Fade, Form, Hero, Offer, RAISED, SANS, Side, Sizes, States, Tick, Tx, U, World, camera, inn, mix, move, out, p, tap, vis } from './craft';

const FB = 28, FBEATS = 76;
export const FUSION_FPS = 60, FUSION_LENGTH = FB * FBEATS; // 35.5 s
const INK = '#171615', W0 = 380, lin = Easing.linear, soft = Easing.inOut(Easing.quad);

/** Mizan's two typefaces, as its own site ships them. */
const FACES = [['Instrument Sans', 'instrument-sans-latin-400-normal.woff2', '400'], ['Instrument Sans', 'instrument-sans-latin-600-normal.woff2', '600'], ['IBM Plex Sans Arabic', 'ibm-plex-sans-arabic-arabic-400-normal.woff2', '400'], ['IBM Plex Sans Arabic', 'ibm-plex-sans-arabic-arabic-600-normal.woff2', '600']];
const Fonts: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [h] = useState(() => delayRender('fonts')); const [ok, set] = useState(false);
  useEffect(() => { (async () => {
    for (const [fam, file, weight] of FACES) document.fonts.add(await new FontFace(fam, `url(${staticFile(`fonts/${file}`)})`, { weight }).load());
    await Promise.all([`600 40px ${SANS}`, `400 40px ${SANS}`].map((f) => document.fonts.load(f)).concat([`600 40px "IBM Plex Sans Arabic"`, `400 40px "IBM Plex Sans Arabic"`, `500 40px "IBM Plex Sans Arabic"`].map((f) => document.fonts.load(f, 'ميزان')))); set(true); })(); }, []);
  useEffect(() => { if (ok) continueRender(h); }, [ok, h]);
  return <><style>{'*{box-sizing:border-box}body{-webkit-font-smoothing:antialiased}svg{max-width:none}'}</style>{ok ? children : null}</>;
};

// ---------- time: which moment of the craft film plays at which beat of this one ----------
const MAP: [number, number][] = [[9, 1.7], [10.8, 2.2], [12.3, 4.1], [15.6, 7.4], [16, 7.75], [16.2, 7.9], [17.2, 8.9], [20, 11.5], [21, 12.4], [24, 14.7], [24.8, 15.4], [25.2, 15.9], [26.6, 17.1], [28, 18.6], [29.5, 19.6], [46, 30], [48.5, 32.2], [50.2, 33.9], [51.5, 35], [54.4, 37.7], [56.2, 39.2], [58.6, 42], [59.8, 43.2], [61.4, 45.6], [61.9, 46], [63.2, 47.2], [64.8, 49.4], [65.2, 49.7], [76, 49.9]];
const craft = (g: number) => { for (let i = 1; i < MAP.length; i++) if (g < MAP[i][0]) { const [a, x] = MAP[i - 1], [z, y] = MAP[i]; return x + (y - x) * Math.max(0, (g - a) / (z - a)); } return 49.9; };

// ---------- words ----------
let ctx: CanvasRenderingContext2D | null = null;
/** "button" is set a touch tighter, so the bars of its two t's join cleanly. */
const track = (t: string) => (t === 'button' ? -0.056 : -0.045);
const cache: Record<string, { w: number; base: number }> = {};
const measure = (t: string, s: number) => cache[t + s] || (cache[t + s] = (() => { ctx = ctx || document.createElement('canvas').getContext('2d')!; ctx.font = `600 ${s}px ${SANS}`; (ctx as unknown as { letterSpacing: string }).letterSpacing = `${track(t) * s}px`; const m = ctx.measureText(t); return { w: m.width, base: (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 }; })());
type Word = { at: number; end: number; t: string; s?: number; c: string; dot?: boolean; cy?: number; drop?: number; sub?: string; own?: boolean; zoom?: number };
const DOT = 0.175;
/** Where a word sits, and where its full stop is. */
const place = (w: Word) => { const s = w.s || W0, m = measure(w.t, s), d = DOT * s, gap = 0.055 * s, tot = m.w + (w.dot ? gap + d : 0), cy = w.cy || 520, left = 960 - tot / 2; return { s, left, w: m.w, cy, d, dx: left + m.w + gap + d / 2, dy: cy + m.base - d / 2 }; };
const comp = (at: number, t: string, sub: string, end: number): Word => ({ at, end, t, c: C.ink, dot: true, cy: 480, drop: at + 0.85, sub });
const WORDS: Word[] = [
  { at: 0, end: 1, t: 'It’s', c: '#fff' }, { at: 1, end: 2, t: 'just', c: '#fff' }, { at: 2, end: 3, t: 'a', c: '#fff' }, { at: 3, end: 5.6, t: 'button', s: 460, c: '#fff', dot: true },
  { at: 5.9, end: 6.9, t: 'Look', c: '#fff' }, { at: 6.9, end: 8.35, t: 'closer', s: 460, c: '#fff', dot: true, own: true, zoom: 7.95 },
  { at: 22, end: 23, t: 'Hover', c: '#fff', s: 440, dot: true, own: true }, { at: 23, end: 25.1, t: 'Press', c: '#fff', s: 440, dot: true, own: true, drop: 24, sub: 'Two steps darker' },
  comp(30, 'Check', 'Checkbox, 16px, corner 4', 32.6), comp(33, 'Choose', 'Radio, 16px, full round', 35.6), comp(36, 'Switch', '36 by 20, 2px gap', 38.6), comp(39, 'Pick', 'Segmented, 36 high, corner 6', 41.6), comp(42, 'Type', 'Input, 36 high, corner 6', 45.9),
  { at: 66.3, end: 67.2, t: 'Every', c: '#fff' }, { at: 67.2, end: 68.7, t: 'detail', s: 460, c: '#fff', dot: true, own: true }, { at: 68.7, end: 69.6, t: 'One', c: '#fff' }, { at: 69.6, end: 71.2, t: 'system', s: 460, c: '#fff', dot: true, own: true },
];
const word = (t: string) => place(WORDS.find((w) => w.t === t)!);
/** Lands hard on its beat. With `drop`, it then falls into the caption line while its full stop becomes the picture. */
const Words: React.FC<{ g: number }> = ({ g }) => <>{WORDS.map((w) => {
  if (g < w.at || g >= w.end) return null;
  const q = place(w), hit = 1 + 0.07 * (1 - p(g, w.at, 0.32, out)), f = w.drop ? p(g, w.drop, 0.6) : 0, o = w.drop ? p(g, w.end - 0.25, 0.25, inn) : 0;
  const zm = w.zoom ? p(g, w.zoom, 0.4, Easing.in(Easing.cubic)) : 0, s = hit * (1 + (100 / q.s - 1) * f), cx = q.left + q.w / 2, x = cx + (960 - cx) * f - (w.dot ? ((hit - 1) * q.w) / 2 : 0), y = q.cy + (897 - q.cy) * f;
  return <div key={w.t} style={{ position: 'absolute', inset: 0, transform: `scale(${1 + zm * 1.6})`, opacity: 1 - zm, transformOrigin: '50% 48%' }}><div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, font: `600 ${q.s}px/1 ${SANS}`, letterSpacing: `${track(w.t)}em`, color: mix(f * 1.6 - 0.3, w.c, C.ink), whiteSpace: 'nowrap', opacity: 1 - o }}>{w.t}</div>
    {w.own && f < 0.5 && <div style={{ position: 'absolute', left: q.dx - q.d / 2, top: q.dy - q.d / 2, width: q.d, height: q.d, borderRadius: '50%', background: '#fff', opacity: 1 - p(g, w.drop || 99, 0.15, lin), transform: `scale(${p(g, w.at + 0.02, 0.35, out)})` }} />}
    {w.sub && <div style={{ position: 'absolute', left: 0, right: 0, top: 960, textAlign: 'center', font: `400 50px/66px ${SANS}`, letterSpacing: '-.015em', color: C.g600, opacity: p(g, w.drop! + 0.55, 0.4, out) * (1 - o) }}>{w.sub}</div>}</div>;
})}</>;
const CAPS: [number, number, string, string][] = [[9.4, 12.2, 'It starts with a corner', '6px, on every button and field'], [12.4, 16, 'Built on a 4px grid', 'Every gap has a number'], [16.4, 20.6, 'Three sizes', 'The corner never changes'], [25.2, 26.7, 'Focus', '2px ring, 2px gap'], [26.7, 28.1, 'Loading', 'The size holds still'], [28.1, 29.55, 'Disabled', 'The colour steps back'], [46.3, 48.6, 'Different jobs', 'Same height, same corner'], [48.9, 51.4, 'Lay them on top', 'One line'], [51.5, 54.4, 'Corners that nest', 'Card, control, inside']];
const Caps: React.FC<{ g: number }> = ({ g }) => <>{CAPS.map(([a, z, t, s]) => { if (g < a || g >= z) return null; const i = p(g, a, 0.55, out), o = p(g, z - 0.22, 0.22, inn);
  return <div key={t} style={{ position: 'absolute', left: 0, right: 0, top: 838, textAlign: 'center' }}><div style={{ overflow: 'hidden', height: 122 }}><div style={{ font: `600 100px/118px ${SANS}`, letterSpacing: '-.045em', color: C.ink, transform: `translateY(${(1 - i) * 100 - o * 100}%)` }}>{t}</div></div><div style={{ font: `400 50px/66px ${SANS}`, letterSpacing: '-.015em', color: C.g600, opacity: p(g, a + 0.15, 0.4, out) * (1 - o) }}>{s}</div></div>; })}</>;

// ---------- the shape, in screen pixels: full stop, full frame, or a Mizan control at its true proportions ----------
type Pose = { x: number; y: number; w: number; h: number; r: number; bg: string; bd: string };
const P = (x: number, y: number, w: number, h: number, r: number, bg: string = C.c600, bd = bg): Pose => ({ x, y, w, h, r, bg, bd });
const FULL = (c: string = C.c600) => P(960, 540, 2140, 1260, 90, c), BTN = (c: string = C.c600) => P(960, 430, 137.05 * 8.5, 306, 51, c);
const dot = (t: string) => { const q = word(t); return P(q.dx, q.dy, q.d, q.d, q.d / 2); };
const lerp = (a: Pose, z: Pose, t: number): Pose => { const n = (x: number, y: number) => x + (y - x) * t; return P(n(a.x, z.x), n(a.y, z.y), n(a.w, z.w), n(a.h, z.h), Math.min(n(a.r, z.r), n(a.w, z.w) / 2, n(a.h, z.h) / 2), mix(t, a.bg, z.bg), mix(t, a.bd, z.bd)); };
const run = (g: number, first: Pose, keys: [number, number, Pose][]) => keys.reduce((v, [a, l, z]) => { const t = p(g, a, l); return t <= 0 ? v : t >= 1 ? z : lerp(v, z, t); }, first);
const shape = (g: number): Pose | null => {
  if (g >= 3 && g < 10) return run(g, dot('button'), [[4.75, 0.85, FULL()], [8.1, 1, P(564 + 4523, 100 + 1188, 9045, 2376, 396)]]);
  if (g >= 20.9 && g < 24.95) return run(g, BTN(), [[20.9, 0.9, FULL()], [21.95, 0.1, FULL(C.c700)], [22.95, 0.1, FULL(C.c800)], [24, 0.85, BTN(C.c800)]]);
  if (g >= 29.5 && g < 46) return run(g, BTN(C.g50), [[29.5, 0.5, dot('Check')], [31.1, 0.65, P(960, 430, 512, 512, 128)], [32.5, 0.5, dot('Choose')], [34.1, 0.65, P(960, 430, 512, 512, 256)], [35.5, 0.5, dot('Switch')],
    [37.1, 0.65, P(960, 430, 828, 460, 230, C.g300)], [37.8, 0.3, P(960, 430, 828, 460, 230)], [38.5, 0.5, dot('Pick')], [40.1, 0.65, P(960, 430, 1512, 226.8, 37.8, C.g50, C.g200)], [41.5, 0.5, dot('Type')], [43.1, 0.65, P(960, 430, 1512, 226.8, 37.8, C.white, C.c600)]]);
  if (g >= 65.2) { const c = camera(49.7), s = P((43 - c.x) * c.z + c.sx, (287 - c.y) * c.z + c.sy, 296 * c.z, 36 * c.z, 6 * c.z); return run(g, s, [[65.2, 1, FULL()]]); }
  return null;
};
/** What is inside the shape, scaling with it. */
const Inside: React.FC<{ g: number; s: Pose }> = ({ g, s }) => {
  const at = (z: number, w: number, node: React.ReactNode, op: number) => op <= 0 ? null : <div style={{ opacity: op }}><World cam={{ x: 0, y: 0, z: (z * s.w) / w, sx: s.x, sy: s.y }}>{node}</World></div>;
  const on = (a: number, z: number) => p(g, a, 0.35, soft) * (1 - p(g, z, 0.25, soft)), label = <><Offer x={-43.5} y={0} c="#fff" /><Tx x={-27.5} y={0} a={-1} c="#fff" t="Create offer" /></>;
  const sel = p(g, 40.95, 0.3), t = Math.floor(Math.max(0, g - 43.7) * 8), sw = p(g, 37.8, 0.3);
  if (g < 25) return g > 20 ? <>{at(8.5, 1165, label, (g < 22 ? 1 - p(g, 20.95, 0.4, soft) : p(g, 24.35, 0.35, soft)))}</> : null;
  if (g < 32.8) return <>{at(32, 512, <Tick x={0} y={0} draw={p(g, 31.6, 0.35, out)} />, on(31.5, 32.5))}</>;
  if (g < 35.8) { const d = 8 * p(g, 34.55, 0.4, out); return <>{at(32, 512, <Box x={0} y={0} w={d} h={d} r={9} bg="#fff" />, on(34.5, 35.5))}</>; }
  if (g < 38.8) return <>{at(23, 828, <Box x={-8 + 16 * sw} y={0} w={16} h={16} r={8} bg="#fff" shadow={RAISED} />, on(37.15, 38.5))}</>;
  if (g < 41.8) return <>{at(6.3, 1512, <><Box x={-58.5 + 117 * sel} y={0} w={117} h={30} r={4} bg="#fff" shadow={RAISED} /><Tx x={-58.5} y={0} t="English" c={mix(sel, C.ink, C.g600)} /><Tx x={58.5} y={0} ar t="العربية" c={mix(sel, C.g600, C.ink)} /></>, on(40.2, 41.5))}</>;
  if (g < 46) return <>{at(6.3, 1512, <Tx x={-107} y={0} a={-1} w={400} t={'Noor Trading'.slice(0, t) || '\u200b'}><span style={{ display: 'inline-block', width: 1.2 * U, height: 16 * U, marginLeft: U, background: C.ink, verticalAlign: '-0.2em' }} /></Tx>, p(g, 43.4, 0.2, soft))}</>;
  return null;
};
const Shape: React.FC<{ g: number }> = ({ g }) => { const s = shape(g); if (!s) return null; const pop = g < 4 ? p(g, 3.02, 0.35, out) : 1, border = s.bd !== s.bg ? `inset 0 0 0 6.3px ${s.bd}` : undefined;
  return <div style={{ opacity: g > 9 && g < 10 ? 1 - p(g, 9.05, 0.6, soft) : 1 }}><div style={{ position: 'absolute', left: s.x - s.w / 2, top: s.y - s.h / 2, width: s.w, height: s.h, borderRadius: s.r, background: s.bg, boxShadow: border, transform: `scale(${pop})` }} /><Inside g={g} s={s} /></div>; };

const End: React.FC<{ g: number }> = ({ g }) => { const up = (a: number) => ({ opacity: p(g, a, 0.4, out) * (1 - p(g, 75, 0.25, lin)), transform: `translateY(${(1 - p(g, a, 0.8, out)) * 46}px)` }); if (g < 71.2) return null;
  return <><svg style={{ position: 'absolute', left: 790, top: 130, ...up(71.2) }} width="340" height="340" viewBox="0 0 32 32"><path d="M4.5 16h23" stroke="#fff" strokeWidth="3" strokeLinecap="round" /><rect x="12" y="10" width="8" height="4.5" rx="1.5" fill="#fff" /><path d="M16 17.5 11 25h10Z" fill="#fff" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 480, textAlign: 'center', color: '#fff', font: `600 190px/1.1 ${SANS}`, letterSpacing: '-.05em', ...up(71.45) }}>Mizan</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 712, textAlign: 'center', color: '#fff', font: `400 68px/1.3 ${SANS}`, letterSpacing: '-.02em', ...up(71.7) }}>A design system for B2B products</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 812, textAlign: 'center', color: '#FFE1D3', font: `400 56px/1.3 ${SANS}`, ...up(71.95) }}>mizan.shareefpadar.com</div></>; };

const Film: React.FC = () => {
  const g = useCurrentFrame() / FB, b = craft(g), cam = camera(b), sx = (v: number) => (v - cam.x) * cam.z + cam.sx, sy = (v: number) => (v - cam.y) * cam.z + cam.sy;
  const dark = p(b, 46.1, 1.1, Easing.bezier(0.5, 0, 0.2, 1)), shut = p(g, 75.15, 0.83);
  const real = (g >= 9 && g < 21) || (g >= 24.9 && g < 29.55) || (g >= 46 && g < 66.3); // when the craft film itself is on screen
  return <AbsoluteFill style={{ background: g < 6.5 || g > 70 ? INK : C.ground, overflow: 'hidden' }}>
    {g < 5.7 && <Words g={g} />}
    {real && <>{b < 8 && <Build b={b} cam={cam} />}{b < 8 || b > 12.35 ? <World cam={cam}><Hero b={b} /></World> : null}<Sizes b={b} cam={cam} />{b > 14.7 && <States b={b} cam={cam} />}<Corners b={b} cam={cam} />
      {b > 32 && b < 38.2 && <Fade op={vis(b, 32.5, 38.1, 0.5, 0.35)} />}{b < 3.6 && <Fade op={1 - p(b, 2.6, 0.9)} />}<Form b={b} cam={cam} d={0} />
      <Side b={g} a={56} z={58.8} c={C.ink} t={<>Put them<br />together</>} /><Side b={g} a={59.4} z={62} right c={C.ink} t={<>It reads<br />right to left</>} />
      {dark > 0 && <AbsoluteFill style={{ background: '#0F0E0E', clipPath: `circle(${dark * 2150}px at ${sx(43 - 130)}px ${sy(239)}px)` }}><Form b={b} cam={cam} d={1} /><Side b={g} a={62.5} z={65.5} right c="#E6E3DF" t={<>And works<br />in the dark</>} /></AbsoluteFill>}
      {g > 57 && g < 65.6 && <FormCursor g={g} sx={sx} sy={sy} />}</>}
    <Caps g={g} />
    <div style={{ position: 'absolute', inset: 0, clipPath: shut > 0 ? `inset(0 0 ${shut * 100}% 0)` : undefined }}><Shape g={g} />{g >= 71 && <End g={g} />}</div>
    {g >= 5.7 && <Words g={g} />}
  </AbsoluteFill>;
};
const FormCursor: React.FC<{ g: number; sx: (v: number) => number; sy: (v: number) => number }> = ({ g, sx, sy }) => {
  const m = (a: number, l: number, e = out) => p(g, a, l, e), one = g < 60.2;
  const x = one ? 1500 + (sx(123) - 1500) * m(57.3, 1) : 900 + (sx(-87) + 6 - 900) * m(60.7, 1), y = one ? 1150 + (sy(157) - 1150) * m(57.3, 1) : 1150 + (sy(241) - 1150) * m(60.7, 1), n = m(63.2, 1.2, move);
  return <Cursor x={x + (sx(3) - x) * n} y={y + (sy(291) - y) * n} down={tap(g, 58.6) + tap(g, 61.9) + tap(g, 64.8)} op={vis(g, 57.3, 59.4, 0.3, 0.5) + vis(g, 60.7, 65.4, 0.3, 0.25)} />;
};
export const Fusion: React.FC = () => <Fonts><Audio src={staticFile('audio/mizan-fusion.wav')} /><Film /></Fonts>;
