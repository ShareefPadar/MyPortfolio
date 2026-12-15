// Shared pieces for the Mizan film: the timeline, Mizan's own CSS, colours and timings, the window the
// captured screens sit in, the pointer, and the type that moves (words and letters revealed through a mask).
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Easing, Img, continueRender, delayRender, interpolate, interpolateColors, staticFile, useCurrentFrame } from 'remotion';
import meta from '../public/caps/meta.json';
import cues from './cues.json';

export { cues, meta };
export const FPS = cues.fps;
export const W = 1920;
export const H = 1080;
export const BEAT = 15; // 120 BPM at 30 fps

// Mizan's motion tokens (tokens.css): 120, 180 and 240 ms, one standard curve. Used for everything inside the UI.
export const FAST = 4;
export const BASE = 5;
export const SLOW = 7;
export const ease = Easing.bezier(0.2, 0, 0, 1); // --ease-standard
export const hand = Easing.bezier(0.45, 0, 0.25, 1); // a hand moving a mouse
// Between scenes only: a quicker, springier curve (the Material 3 Expressive and Wise films do the same)
export const spring = Easing.bezier(0.34, 1.45, 0.64, 1);
export const swift = Easing.bezier(0.7, 0, 0.2, 1);

// Mizan's colours (tokens.css): the Coral theme, and the grounds
export const C = {
  coral: '#CA3A47', // coral-600, primary
  coralHover: '#9C2730', // coral-700
  coralActive: '#751E25', // coral-800
  coral50: '#FEF4F4',
  coral100: '#FFF0E9',
  coral200: '#FFE1D3',
  coral300: '#FFB4B3',
  ground: '#ECEBE9', // gray-150
  groundDark: '#111010', // night-0
  ink: '#171615', // gray-950
  secondary: '#5F5D5C', // gray-700
  mute: '#8D8C8B',
  inkDark: '#E6E3DF', // night-900
  border: '#D3D1D0', // gray-300
  guide: '#E8288A', // --color-guide, Show the craft
};

/** Loads Mizan's real stylesheet (tokens, base, every component) and waits for its fonts. */
export const MizanCSS: React.FC = () => {
  const [handle] = useState(() => delayRender('Mizan CSS and fonts'));
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = staticFile('mizan/css/mizan.css');
    link.onload = async () => {
      await Promise.all([
        document.fonts.load('400 40px "Instrument Sans"'),
        document.fonts.load('600 40px "Instrument Sans"'),
        document.fonts.load('600 40px "IBM Plex Sans Arabic"', 'ميزان'),
        document.fonts.load('400 40px "IBM Plex Sans Arabic"', 'العربية'),
      ]);
      continueRender(handle);
    };
    document.head.appendChild(link);
    return () => link.remove();
  }, [handle]);
  // Mizan's own transitions would blur the frame-by-frame states: the film drives every change itself
  return <style>{'.m-btn, .m-segmented-option, .m-switch, .m-switch *, .m-check *, .m-input { transition: none !important; animation: none !important; }'}</style>;
};

export const ramp = (f: number, from: number, len: number, a = 0, b = 1, easing = ease) =>
  interpolate(f, [from, from + len], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing });

// ---------- Type that moves ----------
const SANS = '"Instrument Sans"';
export const ARABIC = '"IBM Plex Sans Arabic"';

/**
 * Words revealed through a mask, one after another: each rises into its line, and leaves upwards at `out`.
 * The text is all there from its first frame of the scene; only its position moves.
 */
export const Words: React.FC<{
  text: string; at: number; out?: number; stagger?: number; size?: number; weight?: number; color?: string;
  font?: string; style?: React.CSSProperties; dir?: 'ltr' | 'rtl'; tracking?: string;
}> = ({ text, at, out, stagger = 3, size = 64, weight = 600, color = C.ink, font = SANS, style, dir = 'ltr', tracking = '-0.02em' }) => {
  const f = useCurrentFrame();
  const words = text.split(' ');
  return (
    <div dir={dir} style={{ position: 'absolute', display: 'flex', flexWrap: 'nowrap', gap: `0 ${size * 0.26}px`, font: `${weight} ${size}px/1.12 ${font}`, letterSpacing: tracking, color, whiteSpace: 'nowrap', ...style }}>
      {words.map((w, i) => {
        const inY = ramp(f, at + i * stagger, SLOW + 2, 105, 0, ease);
        const outY = out === undefined ? 0 : ramp(f, out + i * 2, SLOW, 0, -105, swift);
        return (
          <span key={i} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: size * 0.12, marginBottom: -size * 0.12 }}>
            <span style={{ display: 'inline-block', transform: `translateY(${inY + outY}%)` }}>{w}</span>
          </span>
        );
      })}
    </div>
  );
};

/** One word whose letters rise in at the given frames. */
export const Letters: React.FC<{ text: string; frames: number[]; out?: number; size: number; color: string; style?: React.CSSProperties }> = ({ text, frames, out, size, color, style }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', display: 'flex', font: `600 ${size}px/1 ${SANS}`, letterSpacing: '-0.035em', color, ...style }}>
      {[...text].map((ch, i) => {
        const inY = ramp(f, frames[i], SLOW + 1, 110, 0, spring);
        const outY = out === undefined ? 0 : ramp(f, out + i * 1.5, SLOW, 0, -110, swift);
        return (
          <span key={i} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: size * 0.14, marginBottom: -size * 0.14 }}>
            <span style={{ display: 'inline-block', transform: `translateY(${inY + outY}%)` }}>{ch}</span>
          </span>
        );
      })}
    </div>
  );
};

// ---------- The window: a captured 1440×810 screen shown at 1600×900 ----------
export const WIN = { x: 160, y: 40, w: 1600, h: 900 };
export const K = WIN.w / meta.viewport.width; // CSS px to video px
export const toVideo = (x: number, y: number) => ({ x: WIN.x + x * K, y: WIN.y + y * K });
export type Rect = { x: number; y: number; w: number; h: number };
export const centre = (r: Rect, dx = 0.5, dy = 0.55) => toVideo(r.x + r.w * dx, r.y + r.h * dy);
export const CAPTION_Y = WIN.y + WIN.h + 34; // the line of type under the window

export const Window: React.FC<{ dark?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ dark = 0, style, children }) => (
  <div
    style={{
      position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, overflow: 'hidden', borderRadius: 14,
      boxShadow: `0 0 0 1px ${interpolateColors(dark, [0, 1], ['rgba(44,43,42,0.10)', 'rgba(246,244,241,0.10)'])}, 0 18px 50px rgba(0,0,0,${0.08 + dark * 0.25})`,
      ...style,
    }}
  >
    {children}
  </div>
);

/** One captured screen, filling the window. */
export const Cap: React.FC<{ name: string; opacity?: number; style?: React.CSSProperties }> = ({ name, opacity = 1, style }) => (
  <Img src={staticFile(`caps/${name}.png`)} style={{ position: 'absolute', left: 0, top: 0, width: WIN.w, height: WIN.h, maxWidth: 'none', opacity, ...style }} />
);

// ---------- The pointer ----------
export type Stop = { f: number; x: number; y: number };
/** A macOS-style arrow that moves between stops at hand speed and dips when it clicks. */
export const Pointer: React.FC<{ stops: Stop[]; size?: number; clicks?: number[] }> = ({ stops, size = 34, clicks = [] }) => {
  const f = useCurrentFrame();
  let x = stops[0].x, y = stops[0].y;
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i], b = stops[i + 1];
    if (f >= a.f && f <= b.f) {
      const t = interpolate(f, [a.f, b.f], [0, 1], { easing: hand });
      x = a.x + (b.x - a.x) * t; y = a.y + (b.y - a.y) * t;
    } else if (f > b.f) { x = b.x; y = b.y; }
  }
  const press = clicks.some((c) => f >= c && f < c + FAST);
  return (
    <svg viewBox="0 0 17 25" width={size * 0.68} height={size} style={{ position: 'absolute', left: x, top: y, transform: `scale(${press ? 0.9 : 1})`, transformOrigin: '0 0', filter: 'drop-shadow(0 1px 1.5px rgba(0,0,0,0.3))' }}>
      <path d="M1.5 1.5v19.2l4.6-4.4 3.2 7.2 3.1-1.3-3.1-7h6.4z" fill="#171615" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
};

export const Fill: React.FC<{ color: string; children?: React.ReactNode; style?: React.CSSProperties }> = ({ color, children, style }) => (
  <AbsoluteFill style={{ background: color, ...style }}>{children}</AbsoluteFill>
);

/** A key, drawn like a keycap. */
export const Keycap: React.FC<{ k: string; o: number }> = ({ k, o }) => (
  <span style={{ opacity: o, display: 'inline-block', minWidth: 72, padding: '8px 18px', border: `2px solid ${C.border}`, borderBottomWidth: 4, borderRadius: 10, background: '#fff', font: `600 28px/1.2 ${SANS}`, color: C.ink, textAlign: 'center' }}>{k}</span>
);

/** A token name in mono, as a small chip that pops in. */
export const Token: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties; done?: number }> = ({ at, children, style, done }) => {
  const f = useCurrentFrame();
  const s = ramp(f, at, BASE + 2, 0.6, 1, spring), o = ramp(f, at, FAST);
  const fade = done === undefined ? 1 : interpolate(f, [done, done + BASE], [1, 0.45], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <span style={{ position: 'absolute', opacity: o * fade, transform: `scale(${s})`, font: '28px/1 var(--font-mono)', color: C.ink, background: '#fff', border: `1.5px solid ${C.border}`, borderRadius: 8, padding: '10px 14px', whiteSpace: 'nowrap', ...style }}>{children}</span>
  );
};
