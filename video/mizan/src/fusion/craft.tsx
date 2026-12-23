// The craft half of the Mizan film: one control, drawn at its real measurements, that never cuts away. It only changes.
// Times here (b) are the craft scenes' own beats; Film.tsx maps the film's beats onto them.
// World units are Mizan's CSS pixels; the camera says how many screen pixels each one gets.
import React from 'react';
import { Easing, interpolateColors } from 'remotion';
import { ICONS } from './icons';

export const SANS = '"Instrument Sans"', AR = '"IBM Plex Sans Arabic"';
export const C = { ground: '#EFEDEA', white: '#FFFFFF', g50: '#FBFAF8', g100: '#F4F2F1', g200: '#E6E5E3', g300: '#D3D1D0', g400: '#B2B1AF', g600: '#6D6B6A', ink: '#2C2B2A', c600: '#CA3A47', c700: '#9C2730', c800: '#751E25' };
export const move = Easing.bezier(0.7, 0, 0.08, 1), out = Easing.bezier(0.16, 1, 0.3, 1), inn = Easing.bezier(0.5, 0, 0.9, 0.4);
type Key = [number, number, number, ((t: number) => number)?]; // [beat, length in beats, value, ease]
export const p = (b: number, at: number, len: number, e = move) => e(Math.min(1, Math.max(0, (b - at) / len)));
export const k = (b: number, v0: number, keys: Key[]) => keys.reduce((v, [at, len, to, e]) => v + (to - v) * p(b, at, len, e || move), v0);
export const mix = (t: number, a: string, z: string) => interpolateColors(Math.min(1, Math.max(0, t)), [0, 1], [a, z]);
const kc = (b: number, v0: string, keys: [number, number, string][]) => keys.reduce((v, [at, len, to]) => mix(p(b, at, len, Easing.inOut(Easing.quad)), v, to), v0);
/** visible from a to z, with soft edges */
export const vis = (b: number, a: number, z: number, i = 0.35, o = 0.3) => p(b, a, i, out) * (1 - p(b, z - o, o, Easing.inOut(Easing.quad)));

// ---------- camera ----------
const heroW = (b: number) => k(b, 137.05, [[19.7, 1, 16], [23.6, 0.9, 36], [25.6, 1, 240]]);
/** While the shape changes, its width on screen is what is steered, so nothing balloons past the frame. */
const heroZ = (b: number) => k(b, 137.05 * 8.5, [[19.7, 1, 512], [23.6, 0.9, 828], [25.6, 1, 1512]]) / heroW(b);
type Pt = [number, number];
/** A long zoom that never lets go of one corner: the corner slides from s0 to s1 while the scale changes evenly. */
const lock = (t: number, a: Pt, s0: Pt, s1: Pt, z0: number, z1: number) => ({ z: z0 * (z1 / z0) ** t, x: a[0], y: a[1], sx: s0[0] + (s1[0] - s0[0]) * t, sy: s0[1] + (s1[1] - s0[1]) * t });
export const camera = (b: number) => {
  if (b < 4.1) return lock(p(b, 2.2, 1.9), [-68.525, -18], [564, 100], [377.5, 277], 66, 8.5);
  if (b >= 37.7) { const c = lock(p(b, 37.7, 1.5), [-125, -23], [440, 110], [941.6, 96.3], 40, 2.55); return { ...c, sx: c.sx - 820 * p(b, 42.1, 1.2) }; }
  if (b >= 32.2) return lock(p(b, 32.2, 1.7), [-120, -18], [492, 270.1], [640, 310], 3.9, 40);
  if (b >= 30) return { z: k(b, 6.3, [[30, 1, 3.9]]), x: 0, y: k(b, 0, [[30, 1, 23]]), sx: 960, sy: 430 };
  return { z: b > 19.7 ? heroZ(b) : k(b, 8.5, [[7.9, 1, 3.6], [11.6, 1, 8.5]]), x: k(b, 0, [[7.9, 1, 10.8], [11.6, 1, 0]]), y: 0, sx: 960, sy: 430 };
};
type Cam = ReturnType<typeof camera>;
export const U = 10; // layout happens at 10x and is scaled down, so type stays sharp and never jitters
export const World: React.FC<{ cam: Cam; children: React.ReactNode }> = ({ cam, children }) => <div style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, transformOrigin: '0 0', transform: `translate(${cam.sx}px,${cam.sy}px) scale(${cam.z / U}) translate(${-cam.x * U}px,${-cam.y * U}px)` }}>{children}</div>;

// ---------- drawing ----------
/** A box placed by its centre. */
export const Box: React.FC<{ x: number; y: number; w: number; h: number; r: number; bg?: string; bd?: string; bw?: number; op?: number; shadow?: string; children?: React.ReactNode; clip?: boolean }> = ({ x, y, w, h, r, bg, bd, bw = 1, op = 1, shadow, children, clip }) => (
  <div style={{ position: 'absolute', left: (x - w / 2) * U, top: (y - h / 2) * U, width: w * U, height: h * U, borderRadius: Math.min(r, h / 2, w / 2) * U, background: bg, boxShadow: [bd ? `inset 0 0 0 ${bw * U}px ${bd}` : '', shadow || ''].filter(Boolean).join(',') || undefined, opacity: op, overflow: clip ? 'hidden' : undefined }}>{children}</div>);
export const RAISED = `0 ${U}px ${U}px rgb(44 43 42 / .08), 0 ${2 * U}px ${6 * U}px rgb(44 43 42 / .1)`;
/** Text placed by its middle line; a: -1 starts at x, 0 centred, 1 ends at x. */
export const Tx: React.FC<{ x: number; y: number; t: string; s?: number; w?: number; c?: string; a?: number; op?: number; ar?: boolean; children?: React.ReactNode }> = ({ x, y, t, s = 14, w = 600, c = C.ink, a = 0, op = 1, ar, children }) => op <= 0 ? null : (
  <div lang={ar ? 'ar' : 'en'} dir={ar ? 'rtl' : 'ltr'} style={{ position: 'absolute', left: x * U, top: y * U, transform: `translate(${-50 * (a + 1)}%,-50%)`, font: `${w} ${s * U}px/${20 * U}px ${ar ? AR : SANS}`, color: c, whiteSpace: 'nowrap', opacity: op }}>{t}{children}</div>);
export const Offer: React.FC<{ x: number; y: number; c: string; op?: number; s?: number }> = ({ x, y, c, op = 1, s = 1 }) => <svg viewBox={ICONS.offer.vb} style={{ position: 'absolute', left: (x - 8) * U, top: (y - 8) * U, width: 16 * U, height: 16 * U, color: c, opacity: op, transform: `scale(${s})` }} dangerouslySetInnerHTML={{ __html: ICONS.offer.d }} />;
export const Tick: React.FC<{ x: number; y: number; draw: number; op?: number; s?: number }> = ({ x, y, draw, op = 1, s = 1 }) => draw <= 0 ? null : <svg viewBox="0 0 16 16" style={{ position: 'absolute', left: (x - 8) * U, top: (y - 8) * U, width: 16 * U, height: 16 * U, opacity: op, transform: `scale(${s})` }}><path d="M4 8.2 6.8 11 12 5.4" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - draw} /></svg>;
/** Rounded rectangle path in screen space, starting mid top-left corner so it can be drawn outwards both ways. */
const path = (cam: Cam, l: number, t: number, w: number, h: number, r: number) => {
  const X = (v: number) => (v - cam.x) * cam.z + cam.sx, Y = (v: number) => (v - cam.y) * cam.z + cam.sy, R = r * cam.z, q = r * (1 - Math.SQRT1_2), A = (x: number, y: number) => `A${R} ${R} 0 0 1 ${X(x)} ${Y(y)}`;
  return `M${X(l + q)} ${Y(t + q)}${A(l + r, t)}L${X(l + w - r)} ${Y(t)}${A(l + w, t + r)}L${X(l + w)} ${Y(t + h - r)}${A(l + w - r, t + h)}L${X(l + r)} ${Y(t + h)}${A(l, t + h - r)}L${X(l)} ${Y(t + r)}${A(l + q, t + q)}`;
};
const Svg: React.FC<{ children: React.ReactNode; op?: number }> = ({ children, op = 1 }) => op <= 0 ? null : <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, opacity: op, overflow: 'visible' }}>{children}</svg>;
export const num = (s: number): React.CSSProperties => ({ font: `600 ${s}px/1 ${SANS}`, fontVariantNumeric: 'tabular-nums', letterSpacing: '-.03em' });

export const Side: React.FC<{ b: number; a: number; z: number; t: React.ReactNode; right?: boolean; c: string }> = ({ b, a, z, t, right, c }) => b < a || b >= z ? null : (
  <div style={{ position: 'absolute', top: 0, height: 1080, [right ? 'right' : 'left']: 130, display: 'flex', alignItems: 'center' }}><div style={{ font: `600 124px/1.04 ${SANS}`, letterSpacing: '-.045em', color: c, opacity: p(b, a, 0.5, out) * (1 - p(b, z - 0.3, 0.3)), transform: `translateY(${(1 - p(b, a, 0.8, out)) * 50}px)` }}>{t}</div></div>);

export const Cursor: React.FC<{ x: number; y: number; down?: number; op: number }> = ({ x, y, down = 0, op }) => op <= 0 ? null : <svg width="92" height="92" viewBox="0 0 24 24" style={{ position: 'absolute', left: x - 18, top: y - 12, opacity: op, transform: `scale(${1 - down * 0.14})`, transformOrigin: '18px 12px', filter: 'drop-shadow(0 6px 10px rgb(0 0 0 / .22))' }}><path d="M5 3.2v15.6l4.2-3.9 2.7 6.1 2.9-1.3-2.7-6h5.7Z" fill="#171615" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>;
export const tap = (b: number, at: number) => p(b, at - 0.12, 0.12, Easing.linear) * (1 - p(b, at + 0.12, 0.2, Easing.linear));

// ---------- the button, at any of its three real sizes ----------
const SIZE = { sm: { w: 123.4, h: 32, pad: 13, fs: 13, tw: 73.41 }, md: { w: 137.05, h: 36, pad: 17, fs: 14, tw: 79.05 }, lg: { w: 145.05, h: 40, pad: 21, fs: 14, tw: 79.05 } };
const Button: React.FC<{ n: keyof typeof SIZE; x: number; op: number }> = ({ n, x, op }) => { const s = SIZE[n], l = x - s.w / 2; return op <= 0 ? null : <><Box x={x} y={0} w={s.w} h={s.h} r={6} bg={C.c600} op={op} /><Offer x={l + s.pad + 8} y={0} c="#fff" op={op} /><Tx x={l + s.pad + 24} y={0} a={-1} s={s.fs} c="#fff" t="Create offer" op={op} /></>; };

/** The one shape: button → checkbox → radio → switch → segmented → input. */
export const Hero: React.FC<{ b: number }> = ({ b }) => {
  const w = heroW(b), h = k(b, 36, [[19.7, 1, 16], [23.6, 0.9, 20], [25.6, 1, 36]]);
  const r = k(b, 6, [[19.7, 1, 4], [21.8, 0.8, 8], [23.6, 0.9, 10], [25.6, 1, 6]]);
  const bg = kc(b, C.c600, [[13.3, 0.2, C.c700], [14.6, 0.1, C.c800], [15.7, 0.2, C.c600], [18.6, 0.35, C.g50], [19.7, 0.6, C.c600], [23.7, 0.5, C.g300], [24.7, 0.35, C.c600], [25.6, 0.8, C.g50], [28, 0.6, C.white]]);
  const bd = kc(b, C.c600, [[13.3, 0.2, C.c700], [14.6, 0.1, C.c800], [15.7, 0.2, C.c600], [18.6, 0.35, C.g200], [19.7, 0.6, C.c600], [23.7, 0.5, C.g300], [24.7, 0.35, C.c600], [25.6, 0.8, C.g200], [28, 0.6, C.g300]]);
  const fg = kc(b, '#FFFFFF', [[18.6, 0.35, C.g400]]);
  const fill = p(b, 4.7, 0.9), ghost = b < 5.7;
  const gone = vis(b, 32, 99, 0.01) ? 1 - p(b, 32.15, 0.35, Easing.linear) : 1;
  const icon = p(b, 5.3, 0.6, out), label = p(b, 5.6, 0.6, out), txt = (1 - p(b, 19.6, 0.4)) * (1 - vis(b, 17.1, 18.6, 0.2, 0.2));
  // the inner part: radio dot → switch thumb → segmented thumb → the input's own surface
  const iw = k(b, 0, [[22, 0.7, 8], [23.6, 0.9, 16], [25.6, 1, 117], [28, 0.8, 238]]), ih = k(b, 0, [[22, 0.7, 8], [23.6, 0.9, 16], [25.6, 1, 30], [28, 0.8, 34]]), ir = k(b, 4, [[23.6, 0.9, 8], [25.6, 1, 4], [28, 0.8, 5]]);
  const ix = k(b, 0, [[23.6, 0.7, -8], [24.7, 0.45, 8], [25.6, 1, -58.5], [26.9, 0.5, 58.5], [28, 0.8, 0]]);
  const seg = vis(b, 26, 28.3), sel = p(b, 26.9, 0.5), typed = Math.floor(Math.max(0, b - 28.7) * 12), foc = vis(b, 28.5, 30.4, 0.3, 0.3);
  if (b < 4.6 || gone <= 0) return null;
  return <div style={{ opacity: gone }}>
    {ghost ? <div style={{ position: 'absolute', left: -68.525 * U, top: -18 * U, width: 137.05 * U * fill, height: 36 * U, overflow: 'hidden' }}><div style={{ width: 137.05 * U, height: 36 * U, borderRadius: 6 * U, background: C.c600 }} /></div>
      : <Box x={0} y={0} w={w} h={h} r={r} bg={bg} bd={bd} />}
    {foc > 0 && <Box x={0} y={0} w={240} h={36} r={6} bd={C.c600} op={foc} />}
    <Offer x={-43.5} y={0} c={fg} op={icon * txt} s={0.6 + 0.4 * icon} /><Tx x={-27.5} y={(1 - label) * 5} a={-1} c={fg} t="Create offer" op={label * txt} />
    <Tick x={0} y={0} draw={p(b, 20.7, 0.45, out)} op={1 - p(b, 21.8, 0.35)} s={1 - 0.7 * p(b, 21.8, 0.4)} />
    {iw > 0.2 && <Box x={ix} y={0} w={iw} h={ih} r={ir} bg="#fff" shadow={b > 23.6 && b < 28.4 ? RAISED : undefined} />}
    <Tx x={-58.5} y={0} t="English" op={seg} c={mix(sel, C.ink, C.g600)} /><Tx x={58.5} y={0} t="العربية" ar op={seg} c={mix(sel, C.g600, C.ink)} />
    <Tx x={-107} y={0} a={-1} w={400} t={'Noor Trading'.slice(0, typed) || '\u200b'} op={p(b, 28.4, 0.1)}>{b > 28.5 && b < 30.4 && <span style={{ display: 'inline-block', width: 1.2 * U, height: 16 * U, marginLeft: U, background: C.ink, verticalAlign: '-0.2em', opacity: typed < 13 || Math.floor(b * 2) % 2 ? 1 : 0 }} />}</Tx>
  </div>;
};

export const Build: React.FC<{ b: number; cam: Cam }> = ({ b, cam }) => { // the outline, the corner circle, the grid and the paddings
  const X = (v: number) => (v - cam.x) * cam.z + cam.sx, Y = (v: number) => (v - cam.y) * cam.z + cam.sy;
  if (b > 8) return null;
  const line = k(b, 0, [[0.15, 1.5, 0.09, Easing.inOut(Easing.cubic)], [2.1, 1.9, 1]]), circ = vis(b, 0.9, 2.7, 0.8, 0.5), g = vis(b, 4, 7.7, 0.8, 0.5), L = -68.525, cx = X(L + 6), cy = Y(-12), R = 6 * cam.z;
  const dims: [number, number, string][] = [[1, 16, '16'], [17, 16, '16'], [33, 8, '8'], [120.05, 16, '16']], ay = Y(18) + 34;
  return <><Svg op={g * 0.8}>{Array.from({ length: 60 }, (_, i) => X(L + (i - 13) * 4)).map((x, i) => <line key={i} x1={x} x2={x} y1={Y(-18 - 16)} y2={Y(18 + 16)} stroke={C.g400} strokeWidth={1.5} />)}{Array.from({ length: 18 }, (_, i) => Y(-18 + (i - 4) * 4)).map((y, i) => <line key={i} x1={0} x2={1920} y1={y} y2={y} stroke={C.g400} strokeWidth={1.5} />)}</Svg>
    <Svg op={1 - p(b, 5.4, 0.3)}><path d={path(cam, L, -18, 137.05, 36, 6)} fill="none" stroke={C.ink} strokeWidth={k(b, 12, [[2.2, 1.9, 5]])} pathLength={1} strokeDasharray={`${line / 2} ${1 - line} ${line / 2 + 0.001}`} strokeLinecap="butt" /></Svg>
    <Svg op={circ}><circle cx={cx} cy={cy} r={R} fill="none" stroke={C.c600} strokeWidth={5} pathLength={100} strokeDasharray="1.2 1.3" transform={`rotate(${b * 12} ${cx} ${cy})`} /><circle cx={cx} cy={cy} r={11} fill={C.c600} /><line x1={cx} y1={cy} x2={cx - R * Math.SQRT1_2 * p(b, 1, 0.6)} y2={cy - R * Math.SQRT1_2 * p(b, 1, 0.6)} stroke={C.c600} strokeWidth={5} />
      <text x={cx + 44} y={cy + 40} fill={C.c600} style={num(150)}>6</text></Svg>
    {dims.map(([x, w, t], i) => { const o = vis(b, 6 + i * 0.22, 7.8, 0.4), x0 = X(L + x), x1 = X(L + x + w); return <Svg key={i} op={o}><rect x={x0} y={Y(-17)} width={x1 - x0} height={34 * cam.z} fill="#fff" opacity={i === 1 ? 0 : 0.24} /><path d={`M${x0 + 2} ${ay}v18h${x1 - x0 - 4}v-18`} fill="none" stroke={C.ink} strokeWidth={4} /><text x={(x0 + x1) / 2} y={ay + 84} textAnchor="middle" fill={C.ink} style={num(60)}>{t}</text></Svg>; })}
    <Svg op={vis(b, 6.9, 7.8, 0.4)}><path d={`M${X(L) - 30} ${Y(-18) + 2}h-18V${Y(18) - 2}h18`} fill="none" stroke={C.ink} strokeWidth={4} /><text x={X(L) - 72} y={Y(0) + 21} textAnchor="end" fill={C.ink} style={num(60)}>36</text></Svg></>;
};

export const Sizes: React.FC<{ b: number; cam: Cam }> = ({ b, cam }) => {
  const s = p(b, 8, 1) * (1 - p(b, 11.6, 0.9)), X = (v: number) => (v - cam.x) * cam.z + cam.sx, Y = (v: number) => (v - cam.y) * cam.z + cam.sy;
  const xs: [keyof typeof SIZE, number][] = [['sm', -154.5], ['md', 0], ['lg', 165.3]];
  if (b < 8 || b > 12.5) return null;
  return <>{<World cam={cam}><Button n="sm" x={-154.5 * s} op={p(s, 0.1, 0.25)} /><Button n="lg" x={165.3 * s} op={p(s, 0.1, 0.25)} /><Button n="md" x={0} op={1} /></World>}
    {xs.map(([n, x], i) => { const o = vis(b, 8.9 + i * 0.3, 11.6, 0.4), z = SIZE[n], l = x - z.w / 2, t = -z.h / 2, q = p(b, 10 + i * 0.25, 0.6, out) * (1 - p(b, 11.3, 0.3)); return <Svg key={n}><text x={X(x)} y={Y(20) + 100} textAnchor="middle" fill={C.ink} opacity={o} style={num(76)}>{z.h}</text>
      <circle cx={X(l + 6)} cy={Y(t + 6)} r={6 * cam.z + 16} fill="none" stroke={C.ink} strokeWidth={7} pathLength={1} strokeDasharray={`${0.25 * q} 2`} transform={`rotate(180 ${X(l + 6)} ${Y(t + 6)})`} opacity={q} strokeLinecap="round" /><text x={X(l) + 2} y={Y(t) - 34} fill={C.ink} opacity={q} style={num(60)}>6</text></Svg>; })}</>;
};

export const States: React.FC<{ b: number; cam: Cam }> = ({ b, cam }) => {
  const foc = vis(b, 15.9, 17.1, 0.35, 0.2), o = 2 + 5 * (1 - p(b, 15.9, 0.4, out)), load = vis(b, 17.2, 18.6, 0.2, 0.2);
  return <>{(foc > 0 || load > 0) && <World cam={cam}>{foc > 0 && <Box x={0} y={0} w={137.05 + 2 * o + 4} h={36 + 2 * o + 4} r={6 + o + 2} bd={C.ink} bw={2} op={foc} />}
    {load > 0 && <div style={{ position: 'absolute', left: -8 * U, top: -8 * U, width: 16 * U, height: 16 * U, boxSizing: 'border-box', borderRadius: 99 * U, border: `${2 * U}px solid #fff`, borderRightColor: 'transparent', opacity: load, transform: `rotate(${(b - 17) * 308}deg)` }} />}</World>}
    <Cursor x={k(b, 1500, [[12.5, 0.9, 1130, out], [15.5, 0.8, 1560, inn]])} y={k(b, 900, [[12.5, 0.9, 490, out], [15.5, 0.8, 880, inn]])} down={vis(b, 14.55, 15.6, 0.12, 0.15)} op={vis(b, 12.5, 16.2, 0.3, 0.3)} /></>;
};

/** Four controls, stacked, then laid on top of each other until their corners are one line. Then the corners around it. */
export const Corners: React.FC<{ b: number; cam: Cam }> = ({ b, cam }) => {
  if (b < 30 || b > 40) return null;
  const L = -120, rows: [string, number, number][] = [['button', 137.05, -46], ['input', 240, 0], ['select', 200, 46], ['segmented', 240, 92]];
  const lay = p(b, 32.2, 1.5), solid = 1 - p(b, 32.15, 0.35, Easing.linear), nest = p(b, 35, 0.9), leave = 1 - p(b, 37.7, 0.45, Easing.linear), Y = (v: number) => (v - cam.y) * cam.z + cam.sy, X = (v: number) => (v - cam.x) * cam.z + cam.sx;
  const lab = (t: string, name: string, x: number, y: number, s: number, a: number) => <text x={x} y={y + s * 0.36} fill={C.ink} opacity={p(b, a, 0.4, out) * leave} style={num(s)}>{t}<tspan dx={22} fill={C.g600} style={{ font: `400 ${50}px ${SANS}`, letterSpacing: '-.015em' }}>{name}</tspan></text>;
  return <>
    <World cam={cam}>{nest > 0 && <><Box x={L - 5 + 168} y={-23 + 174} w={336} h={348} r={8} bg="#fff" op={nest} /><Box x={L + 120} y={0} w={240} h={36} r={6} bg={C.g100} op={nest * leave} /><Box x={L + 3 + 58.5} y={0} w={117} h={30} r={4} bg="#fff" op={nest * leave} /></>}</World>
    {solid > 0 && <World cam={cam}>{rows.map(([n, w, y], i) => { if (n === 'input') return null; const o = p(b, 30.5 + i * 0.22, 0.6, out), yy = y * (1 - lay) + (1 - o) * 14, m = L + w / 2; return <div key={n} style={{ opacity: Math.min(o, solid) }}>
      {n === 'button' && <><Box x={m} y={yy} w={w} h={36} r={6} bg={C.c600} /><Offer x={L + 25} y={yy} c="#fff" /><Tx x={L + 41} y={yy} a={-1} c="#fff" t="Create offer" /></>}
      {n === 'select' && <><Box x={m} y={yy} w={w} h={36} r={6} bg="#fff" bd={C.g300} /><Tx x={L + 13} y={yy} a={-1} w={400} t="All customers" /><svg viewBox="0 0 16 16" style={{ position: 'absolute', left: (L + w - 28) * U, top: (yy - 8) * U, width: 16 * U, height: 16 * U }}><path d="m4 6 4 4 4-4" fill="none" stroke={C.g600} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg></>}
      {n === 'segmented' && <><Box x={m} y={yy} w={w} h={36} r={6} bg={C.g50} bd={C.g200} /><Box x={L + 61.5} y={yy} w={117} h={30} r={4} bg="#fff" shadow={RAISED} /><Tx x={L + 61.5} y={yy} t="English" /><Tx x={L + 178.5} y={yy} t="العربية" ar c={C.g600} /></>}</div>; })}</World>}
    <Svg op={p(b, 32.1, 0.4) * leave}>{rows.map(([n, w, y]) => <path key={n} d={path(cam, L, y * (1 - lay) - 18, w, 36, 6)} fill="none" stroke={C.ink} strokeWidth={k(b, 4, [[32.2, 1.7, 8]])} />)}
      {nest > 0 && <><path d={path(cam, L - 5, -23, 336, 348, 8)} fill="none" stroke={C.ink} strokeWidth={8} pathLength={1} strokeDasharray={`${nest / 2} ${1 - nest} 1`} /><path d={path(cam, L + 3, -15, 117, 30, 4)} fill="none" stroke={C.c600} strokeWidth={8} pathLength={1} strokeDasharray={`${nest / 2} ${1 - nest} 1`} /></>}</Svg>
    <Svg>{lab('6', 'px', X(L + 8.5), Y(-13.5), 150, 33.6 + (b > 35 ? 99 : 0))}{lab('8', 'Card', X(L + 11), Y(-20.5), 92, 35.6)}{lab('6', 'Control', X(L + 11), Y(-16.5), 92, 35.8)}{lab('4', 'Inside', X(L + 11), Y(-11.6), 92, 36)}</Svg></>;
};

/** The parts become one form, and its own controls turn it to Arabic and to dark. */
export const Form: React.FC<{ b: number; cam: Cam; d: number }> = ({ b, cam, d }) => {
  if (b < 37.7) return null;
  const cx = 43, top = -23, ar = p(b, 42.2, 1.1), m = 1 - 2 * ar, tE = 1 - p(b, 42.4, 0.3), tA = p(b, 42.65, 0.4);
  const txt = mix(d, C.ink, '#E6E3DF'), soft = mix(d, C.g600, '#9D9995'), line = mix(d, C.g200, '#33312F'), ctl = mix(d, C.g300, '#423F3C'), bg = mix(d, C.white, '#181716'), sub = mix(d, C.g50, '#1E1D1C'), acc = mix(d, C.c600, '#FF8386'); // dark uses the lighter coral on checks and switches
  const inn2 = (i: number) => p(b, 37.95 + i * 0.13, 0.8, out), Y = (y: number, i: number) => top + y + (1 - inn2(i)) * 16, x = (v: number) => cx + v * m; // v: from the card's centre, start side negative
  const T = (v: number, y: number, i: number, en: string, arT: string, o: { w?: number; c?: string; a?: number } = {}) => { const a = o.a ?? -1; return <><Tx x={x(v)} y={Y(y, i)} a={a} t={en} w={o.w} c={o.c || txt} op={tE * inn2(i)} /><Tx x={x(v)} y={Y(y, i)} a={-a} ar t={arT} w={o.w} c={o.c || txt} op={tA * inn2(i)} /></>; };
  const g = (i: number, n: React.ReactNode) => <div style={{ opacity: inn2(i) }}>{n}</div>;
  const s = p(b, 42, 0.45), on = p(b, 46, 0.35), press = tap(b, 49.4);
  return <World cam={cam}><Box x={cx} y={top + 174} w={336} h={348} r={8} bg={bg} bd={mix(p(b, 38.2, 0.6), bg, line)} />
    {T(-148, 30, 0, 'Workspace', 'مساحة العمل')}
    {T(-148, 66, 1, 'Name', 'الاسم', { w: 500 })}{g(1, <Box x={cx} y={Y(100, 1)} w={296} h={36} r={6} bg={bg} bd={ctl} />)}{T(-135, 100, 1, 'Noor Trading', 'نور للتجارة', { w: 400 })}
    {T(-148, 144, 2, 'Language', 'اللغة', { w: 500 })}{g(2, <><Box x={cx} y={Y(178, 2)} w={296} h={36} r={6} bg={sub} bd={line} /><Box x={x(-72.5 + 145 * s)} y={Y(178, 2)} w={145} h={30} r={4} bg={mix(d, C.white, '#292826')} shadow={RAISED} /><Tx x={x(-72.5)} y={Y(178, 2)} t="English" c={mix(s, txt, soft)} /><Tx x={x(72.5)} y={Y(178, 2)} t="العربية" ar c={mix(s, soft, txt)} /></>)}
    {g(3, <><Box x={x(-140)} y={Y(226, 3)} w={16} h={16} r={4} bg={acc} /><Tick x={x(-140)} y={Y(226, 3)} draw={p(b, 39.9, 0.4, out)} /></>)}{T(-124, 226, 3, 'Daily summary by email', 'ملخص يومي بالبريد', { w: 400 })}
    {T(-148, 262, 4, 'Dark mode', 'الوضع الداكن', { w: 400 })}{g(4, <><Box x={x(130)} y={Y(262, 4)} w={36} h={20} r={10} bg={mix(on, ctl, acc)} /><Box x={x(122 + 16 * on)} y={Y(262, 4)} w={16} h={16} r={8} bg="#fff" shadow={RAISED} /></>)}
    {g(5, <Box x={cx} y={Y(310, 5)} w={296} h={36} r={6} bg={mix(press, C.c600, C.c800)} />)}{T(0, 310, 5, 'Save changes', 'حفظ التغييرات', { a: 0, c: '#FFFFFF' })}
  </World>;
};

/** Lets big lines fall away before they reach the caption. */
export const Fade: React.FC<{ op: number }> = ({ op }) => <div style={{ position: 'absolute', left: 0, right: 0, top: 640, height: 440, opacity: op, background: `linear-gradient(rgb(239 237 234 / 0), ${C.ground} 170px)` }} />;
