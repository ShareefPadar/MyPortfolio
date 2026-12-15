// Beats 1 and 2: Mizan's real button (its CSS, its icon), built from tokens, then shown in its states.
import React from 'react';
import { interpolateColors, staticFile, useCurrentFrame } from 'remotion';
import { BASE, C, Chapters, FAST, Ground, Pointer, SLOW, ramp } from './kit';

export const BUTTON_LEN = 360;
const ZOOM = 3;
const S = [15, 45, 75, 105, 135]; // when each token lights up
const APPLY = 6; // the change lands this many frames after its token lights up
const TOKENS = ['text-md · 14px · semibold', 'space-4 · 16px', 'control-md · 36px', 'radius-control · 6px', 'color-primary · #171615'];

const Label: React.FC<{ children: React.ReactNode; style: React.CSSProperties }> = ({ children, style }) => (
  <span style={{ position: 'absolute', background: C.guide, color: '#fff', font: '600 9px/1.2 "Instrument Sans"', padding: '1px 3px', borderRadius: 3, whiteSpace: 'nowrap', ...style }}>{children}</span>
);

/** The guide for step i shows while that token is the current one, like Show the craft. */
const guideOpacity = (f: number, i: number) => Math.min(ramp(f, S[i] + APPLY, FAST), 1 - ramp(f, (S[i + 1] ?? S[i] + 30) + 2, FAST));

const Keycap: React.FC<{ k: string; o: number }> = ({ k, o }) => (
  <span style={{ opacity: o, display: 'inline-block', minWidth: 72, padding: '8px 16px', border: `2px solid ${C.border}`, borderBottomWidth: 4, borderRadius: 10, background: '#fff', font: '600 28px/1.2 "Instrument Sans"', color: C.ink, textAlign: 'center' }}>{k}</span>
);

export const Button: React.FC = () => {
  const f = useCurrentFrame();

  // ----- Beat 1: tokens build the button -----
  const built = f >= S[4] + APPLY + SLOW; // from here on, it is purely Mizan's own CSS
  const box = ramp(f, S[1] + APPLY, BASE);
  const fill = ramp(f, S[4] + APPLY, SLOW);
  const build: React.CSSProperties & Record<string, string | number> = built ? {} : {
    fontWeight: f >= S[0] + APPLY ? 600 : 400,
    '--btn-pad': `${ramp(f, S[1] + APPLY, BASE, 0, 16)}px`,
    '--btn-h': `${ramp(f, S[2] + APPLY, BASE, 20, 36)}px`,
    borderRadius: ramp(f, S[3] + APPLY, BASE, 0, 6),
    '--btn-bg': interpolateColors(fill, [0, 1], [`rgba(255,255,255,${box})`, '#171615']),
    '--btn-border': interpolateColors(fill, [0, 1], [`rgba(211,209,208,${box})`, '#171615']),
    '--btn-fg': interpolateColors(fill, [0, 1], ['#171615', '#FFFFFF']),
  };

  // ----- Beat 2: its states -----
  const T = { hover: 216, press: 246, release: 258, focus: 288, busy: 322 };
  const state = f >= T.busy ? 'Busy' : f >= T.focus ? 'Focus' : f >= T.press && f < T.release ? 'Pressed' : f >= T.hover && f < 262 ? 'Hover' : '';
  const stateStyle: React.CSSProperties & Record<string, string> =
    state === 'Hover' ? { '--btn-bg': 'var(--btn-bg-hover)' } :
    state === 'Pressed' ? { '--btn-bg': 'var(--btn-bg-active)' } :
    state === 'Focus' ? { outline: 'var(--focus-width) solid var(--color-focus)', outlineOffset: 'var(--focus-offset)' } :
    state === 'Busy' ? { outline: 'var(--focus-width) solid var(--color-focus)', outlineOffset: 'var(--focus-offset)' } : {};
  const spin = ((f - T.busy) / 21) * 360; // m-spin: one turn in 700 ms

  const cx = 1250 - ramp(f, 180, SLOW, 0, 290); // slides to the centre for its states
  const cy = 470;
  const list = 1 - ramp(f, 180, SLOW);
  const caption = ramp(f, T.hover, FAST);

  return (
    <Ground>
      <style>{`.m-btn { transition: none !important; } .vid-busy::after { animation: none !important; transform: rotate(${spin}deg); }`}</style>

      {/* The token names, in mono: done, current, still to come */}
      <div style={{ position: 'absolute', left: 260, top: cy - 125, opacity: list, font: '30px/1.9 var(--font-mono)' }}>
        {TOKENS.map((t, i) => (
          <div key={t} style={{ color: f >= S[i] ? (f >= (S[i + 1] ?? 1e9) ? C.secondary : interpolateColors(ramp(f, S[i], FAST), [0, 1], [C.mute, C.ink])) : C.mute }}>{t}</div>
        ))}
      </div>

      {/* The button itself, at three times its size */}
      <div style={{ position: 'absolute', left: cx, top: cy, transform: 'translate(-50%, -50%)' }}>
        <div style={{ zoom: ZOOM, position: 'relative' }}>
          <span
            className={`m-btn m-btn--primary${state === 'Busy' ? ' vid-busy' : ''}`}
            aria-busy={state === 'Busy' ? 'true' : undefined}
            style={{ ...build, ...stateStyle }}
          >
            <svg className="m-icon" aria-hidden="true"><use href={`${staticFile('mizan/assets/icons.svg')}#offer`} /></svg>
            <span>Create offer</span>
          </span>
          {/* Guides, in Show the craft's pink */}
          <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 16, background: 'color-mix(in srgb, #E8288A 22%, transparent)', opacity: guideOpacity(f, 1) }} />
          <Label style={{ left: 2, top: -15, opacity: guideOpacity(f, 1) }}>16</Label>
          <span style={{ position: 'absolute', left: -6, top: 0, bottom: 0, width: 1, background: C.guide, opacity: guideOpacity(f, 2) }} />
          <Label style={{ left: -24, top: 'calc(50% - 7px)', opacity: guideOpacity(f, 2) }}>36</Label>
          <span style={{ position: 'absolute', inset: 0, borderRadius: 6, boxShadow: `inset 0 0 0 1px ${C.guide}`, opacity: guideOpacity(f, 3) }} />
          <Label style={{ left: -8, top: -15, opacity: guideOpacity(f, 3) }}>6</Label>
        </div>
      </div>

      {/* Beat 2: which state this is, and the keys pressed */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: cy + 120, textAlign: 'center', opacity: caption, font: '600 34px/1 "Instrument Sans"', color: C.secondary }}>{state}</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: cy + 190, display: 'flex', justifyContent: 'center', gap: 16 }}>
        {f >= T.focus - 2 && f < T.busy + 24 && <Keycap k={f >= T.busy - 2 ? 'Enter' : 'Tab'} o={Math.min(ramp(f, T.focus - 2, FAST), 1 - ramp(f, T.busy + 18, BASE))} />}
      </div>

      <Pointer
        size={52}
        stops={[{ f: 0, x: 1600, y: 1120 }, { f: 198, x: 1600, y: 1120 }, { f: T.hover, x: 1030, y: 478 }, { f: 262, x: 1030, y: 478 }, { f: 280, x: 1640, y: 1130 }]}
        clicks={[T.press]}
      />

      <Chapters at={f < 180 ? 0 : 1} since={f < 180 ? -100 : 180} />
    </Ground>
  );
};
