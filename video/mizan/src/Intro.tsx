// Scenes 1 to 4: the name, one dot becoming Mizan's button token by token, the button's states, and the
// button multiplying into a set of Mizan's real components. Every component here is Mizan's own markup
// and CSS, in its Coral theme.
import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, interpolateColors } from 'remotion';
import { ARABIC, BASE, C, FAST, Fill, Keycap, Letters, Pointer, SLOW, Token, Words, cues, ease, meta, ramp, spring, swift } from './kit';

const Z = 4.2; // the button, at 4.2 times its size
const CX = 960, CY = 470;
const BW = meta.createOffer.w * Z, BH = meta.createOffer.h * Z;
const OFFER = staticFile('mizan/assets/icons.svg') + '#offer';

// ---------- 1. Open: "Mizan", then "ميزان", on coral ----------
export const Open: React.FC = () => {
  const O = cues.open;
  return (
    <Fill color={C.coral}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'relative', height: 300, width: 860 }}>
          <Letters text="Mizan" frames={O.letters} out={72} size={300} color="#fff" style={{ left: 0, right: 0, justifyContent: 'center' }} />
        </div>
        <div style={{ position: 'relative', height: 190, width: 860 }}>
          <Words text="ميزان" at={O.arabic} out={74} size={150} font={ARABIC} color={C.coral200} dir="rtl" tracking="0" style={{ left: 0, right: 0, justifyContent: 'center' }} />
        </div>
      </AbsoluteFill>
    </Fill>
  );
};

/** Mizan's primary button, as markup, at the film's size. `style` carries state overrides. */
const Btn: React.FC<{ label?: string; style?: React.CSSProperties; busy?: boolean; width?: number }> = ({ label = 'Create offer', style, busy, width }) => (
  <span data-theme="coral" style={{ display: 'inline-block', zoom: Z }}>
    <span className={`m-btn m-btn--primary${busy ? ' vid-busy' : ''}`} aria-busy={busy ? 'true' : undefined} style={{ width, ...style }}>
      <svg className="m-icon" aria-hidden="true"><use href={OFFER} /></svg>
      {label && <span>{label}</span>}
    </span>
  </span>
);

// ---------- 2. One dot becomes the button, a token at a time ----------
export const ButtonScene: React.FC = () => {
  const f = useCurrentFrame();
  const B = cues.button;
  // the coral field closes down to a single dot
  const dot = ramp(f, B.dot, BEAT_CLOSE, 2400, 28, swift);
  // then the dot takes the button's tokens: its width (padding), its height, its corner
  const w = ramp(f, B.pill, BASE + 4, 28, BW, spring);
  const h = ramp(f, B.height, BASE + 4, 28, BH, spring);
  const r = f < B.radius ? h / 2 : ramp(f, B.radius, BASE + 3, h / 2, 6 * Z, ease);
  const typed = Math.max(0, Math.min(12, Math.floor((f - B.label) * 1.1)));
  const x0 = CX - BW / 2, y0 = CY - BH / 2;
  const chipsOut = ramp(f, B.captionOut, BASE, 1, 0);
  return (
    <Fill color={C.ground}>
      {f < B.label ? (
        <div style={{ position: 'absolute', left: CX - (f < B.pill ? dot : w) / 2, top: CY - (f < B.pill ? dot : h) / 2, width: f < B.pill ? dot : w, height: f < B.pill ? dot : h, borderRadius: f < B.pill ? dot / 2 : r, background: C.coral }} />
      ) : (
        <div style={{ position: 'absolute', left: x0, top: y0 }}>
          <Btn label={'Create offer'.slice(0, typed)} width={BW / Z} />
        </div>
      )}
      <div style={{ opacity: chipsOut }}>
        <Token at={B.tokenColor} done={B.pill} style={{ left: x0 - 200, top: y0 - 120 }}>color-primary · #CA3A47</Token>
        <Token at={B.pill} done={B.height} style={{ left: x0 - 360, top: CY - 26 }}>space-4 · 16px</Token>
        <Token at={B.height} done={B.radius} style={{ left: x0 + BW + 50, top: CY - 26 }}>control-md · 36px</Token>
        <Token at={B.radius} done={B.label} style={{ left: x0 + BW - 120, top: y0 - 120 }}>radius-control · 6px</Token>
        <Token at={B.label} style={{ left: CX - 215, top: y0 + BH + 60 }}>text-md · 14px · semibold</Token>
      </div>
      <Words text="Start with a token." at={B.caption} out={B.captionOut} size={80} style={{ left: 160, top: 900 }} />
    </Fill>
  );
};
const BEAT_CLOSE = 13;

// ---------- 3. The button's states, one per beat, each one's name huge behind it ----------
export const States: React.FC = () => {
  const f = useCurrentFrame();
  const S = cues.states;
  const state = f >= S.busy ? 'busy' : f >= S.focus ? 'focus' : f >= S.press ? 'pressed' : f >= S.hover ? 'hover' : '';
  const ring = { outline: 'var(--focus-width) solid var(--color-focus)', outlineOffset: 'var(--focus-offset)' };
  const style: React.CSSProperties & Record<string, string> =
    state === 'hover' ? { '--btn-bg': 'var(--btn-bg-hover)' } :
    state === 'pressed' ? { '--btn-bg': 'var(--btn-bg-active)' } :
    state === 'focus' || state === 'busy' ? ring : {};
  const spin = ((f - S.busy) / 21) * 360; // m-spin: one turn in 700 ms
  const nudge = 1 - 0.018 * Math.sin(Math.PI * ramp(f, S.press, 8, 0, 1, ease));
  const big: [string, number, number][] = [['Hover', S.hover, S.press], ['Pressed', S.press, S.focus], ['Focus', S.focus, S.busy], ['Busy', S.busy, 400]];
  return (
    <Fill color={interpolateColors(ramp(f, S.point, BASE), [0, 1], [C.ground, C.coral50])}>
      <style>{`.vid-busy::after { animation: none !important; transform: rotate(${spin}deg); }`}</style>
      {big.map(([t, a, b]) => <Words key={t} text={t} at={a} out={b - 3} size={430} color={C.coral200} tracking="-0.045em" style={{ left: 110, top: CY - 260 }} />)}
      <AbsoluteFill style={{ transform: `scale(${nudge})` }}>
        <div style={{ position: 'absolute', left: CX - BW / 2, top: CY - BH / 2 }}>
          <Btn style={style} busy={state === 'busy'} label={state === 'busy' ? 'Create offer' : 'Create offer'} />
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: CY + 130, display: 'flex', justifyContent: 'center' }}>
          {f >= S.focus - 2 && f < 392 && <Keycap k={f >= S.busy - 2 ? 'Enter' : 'Tab'} o={Math.min(ramp(f, S.focus - 2, FAST), 1 - ramp(f, 380, BASE))} />}
        </div>
      </AbsoluteFill>
      <Pointer size={56} stops={[{ f: 0, x: 1700, y: 1130 }, { f: S.point, x: 1700, y: 1130 }, { f: S.hover, x: CX + 90, y: CY + 4 }, { f: S.focus, x: CX + 90, y: CY + 4 }, { f: S.focus + 18, x: 1700, y: 1130 }]} clicks={[S.press]} />
    </Fill>
  );
};

// ---------- 4. The button multiplies into Mizan's components ----------
const TZ = 2.2, TW = 500, TH = 236, GAP = 28, GX = (1920 - 3 * TW - 2 * GAP) / 2, GY = 70;
const tilePos = (i: number) => ({ x: GX + (i % 3) * (TW + GAP), y: GY + Math.floor(i / 3) * (TH + GAP) });
const TILES: React.ReactNode[] = [
  <span className="m-btn m-btn--primary"><svg className="m-icon" aria-hidden="true"><use href={OFFER} /></svg><span>Create offer</span></span>,
  <label className="m-switch"><input type="checkbox" role="switch" defaultChecked /><span>Online payments</span></label>,
  <div className="m-segmented" role="radiogroup" aria-label="Period"><button type="button" role="radio" className="m-segmented-option" aria-checked="false">Today</button><button type="button" role="radio" className="m-segmented-option" aria-checked="true">This week</button></div>,
  <div className="m-field" style={{ width: 190 }}><label className="m-label">Workspace name</label><input className="m-input" defaultValue="Noor Trading" /></div>,
  <div style={{ display: 'flex', gap: 6 }}><span className="m-badge">Draft</span><span className="m-badge m-tone-success">Paid</span><span className="m-badge m-tone-danger">Overdue</span></div>,
  <label className="m-check"><input type="checkbox" defaultChecked /> <span>Email me each invoice</span></label>,
  <div style={{ display: 'flex', gap: 6 }}>{[['OS', ''], ['LH', ' m-tone-info'], ['YN', ' m-tone-success'], ['HK', ' m-tone-warning']].map(([i, t]) => <span key={i} className={`m-avatar${t}`} role="img" aria-label={i}><span aria-hidden="true">{i}</span></span>)}</div>,
  <span className="m-rating" role="img" aria-label="Rated 4.6 out of 5"><span className="m-rating-stars">{[0, 1, 2, 3].map((i) => <span key={i} className="m-rating-star" />)}<span className="m-rating-star m-rating-star--half" /></span><span className="m-rating-value">4.6</span><span className="m-rating-count">(128 reviews)</span></span>,
  <span className="m-btn"><span>Save draft</span></span>,
];

export const Multiply: React.FC = () => {
  const f = useCurrentFrame();
  const M = cues.multiply, start = cues.scenes.multiply[0];
  const out = ramp(f, M.out, 12, 0, 1, swift);
  // the big button travels to the first tile and shrinks to the tiles' size
  const t0 = tilePos(0), move = ramp(f, start, M.tiles[0] - start, 0, 1, ease);
  const z = Z + (TZ - Z) * move;
  const bx = CX + (t0.x + TW / 2 - CX) * move, by = CY + (t0.y + TH / 2 - CY) * move;
  return (
    <Fill color={interpolateColors(ramp(f, start, SLOW), [0, 1], [C.coral50, C.coral100])}>
      <div data-theme="coral" style={{ position: 'absolute', inset: 0, opacity: 1 - out, transform: `scale(${1 - 0.08 * out})` }}>
        {TILES.map((node, i) => {
          const p = tilePos(i), at = M.tiles[i];
          const s = ramp(f, at, BASE + 5, 0.55, 1, spring), o = ramp(f, at, FAST);
          return (
            <div key={i} style={{ position: 'absolute', left: p.x, top: p.y, width: TW, height: TH, borderRadius: 22, background: '#fff', boxShadow: '0 1px 2px rgba(23,22,21,.06), 0 10px 30px rgba(156,39,48,.07)', opacity: o, transform: `scale(${s})`, display: 'grid', placeItems: 'center' }}>
              {i > 0 && <div style={{ zoom: TZ }}>{node}</div>}
            </div>
          );
        })}
        {/* the first tile's content is the button itself, still travelling */}
        <div style={{ position: 'absolute', left: bx, top: by, transform: 'translate(-50%, -50%)' }}>
          <div style={{ zoom: z }}>{TILES[0]}</div>
        </div>
      </div>
      <Words text="One system." at={M.caption} out={M.out} size={80} color={C.coralHover} style={{ left: GX, top: GY + 3 * TH + 2 * GAP + 44 }} />
    </Fill>
  );
};
