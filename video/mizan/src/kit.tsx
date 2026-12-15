// Shared pieces for the Mizan video: Mizan's own CSS and timings, the window the screens sit in,
// the pointer, the chapter list and the captured screens.
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Easing, Img, continueRender, delayRender, interpolate, interpolateColors, staticFile, useCurrentFrame } from 'remotion';
import meta from '../public/caps/meta.json';

export const FPS = 30;
export const W = 1920;
export const H = 1080;

// Mizan's motion tokens (tokens.css): 120, 180 and 240 ms, one standard curve
export const FAST = 4; // 120 ms
export const BASE = 5; // 180 ms
export const SLOW = 7; // 240 ms
export const ease = Easing.bezier(0.2, 0, 0, 1); // --ease-standard
export const hand = Easing.bezier(0.45, 0, 0.25, 1); // a hand moving a mouse: eases in and out

// Mizan's colours (tokens.css), for the ground around the screens
export const C = {
  ground: '#ECEBE9', // gray-150
  groundDark: '#111010', // night-0
  ink: '#171615', // gray-950
  mute: '#B2B1AF', // gray-400
  secondary: '#5F5D5C', // gray-700
  inkDark: '#E6E3DF', // night-900
  muteDark: '#5A5753', // night-500
  border: '#D3D1D0', // gray-300
  borderDark: '#33312F', // night-300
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
      ]);
      continueRender(handle);
    };
    document.head.appendChild(link);
    return () => link.remove();
  }, [handle]);
  return null;
};

export const ramp = (f: number, from: number, len: number, a = 0, b = 1, easing = ease) =>
  interpolate(f, [from, from + len], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing });

// ---------- The window: a captured 1440×810 screen shown at 1600×900 ----------
export const WIN = { x: 160, y: 40, w: 1600, h: 900 };
export const K = WIN.w / meta.viewport.width; // CSS px to video px
export const toVideo = (x: number, y: number) => ({ x: WIN.x + x * K, y: WIN.y + y * K });
export type Rect = { x: number; y: number; w: number; h: number };
export const centre = (r: Rect, dx = 0.5, dy = 0.55) => toVideo(r.x + r.w * dx, r.y + r.h * dy);

export const Window: React.FC<{ dark?: number; children: React.ReactNode }> = ({ dark = 0, children }) => (
  <div
    style={{
      position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, overflow: 'hidden', borderRadius: 14,
      boxShadow: `0 0 0 1px ${interpolateColors(dark, [0, 1], ['rgba(44,43,42,0.10)', 'rgba(246,244,241,0.10)'])}, 0 2px 6px rgba(0,0,0,${0.06 + dark * 0.2})`,
    }}
  >
    {children}
  </div>
);

/** One captured screen, filling the window. */
export const Cap: React.FC<{ name: string; opacity?: number; style?: React.CSSProperties }> = ({ name, opacity = 1, style }) => (
  <Img src={staticFile(`caps/${name}.png`)} style={{ position: 'absolute', left: 0, top: 0, width: WIN.w, height: WIN.h, maxWidth: 'none', opacity, ...style }} />
);

/** Captured screens that replace each other: each one fades in over its own length, on top of the last. */
export const Shots: React.FC<{ list: [number, string, number?][]; style?: React.CSSProperties }> = ({ list, style }) => {
  const f = useCurrentFrame();
  return (
    <>
      {list.map(([from, name, fade = FAST], i) =>
        f >= from || i === 0 ? <Cap key={name + i} name={name} opacity={i === 0 ? 1 : ramp(f, from, fade)} style={style} /> : null,
      )}
    </>
  );
};

// ---------- The pointer ----------
export type Stop = { f: number; x: number; y: number; down?: boolean };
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

// ---------- The chapter list ----------
export const CHAPTERS = ['Tokens', 'States', 'Screens', 'Measured', 'Dark', 'Arabic'];
/** A quiet list at the bottom left: the current chapter dark, the rest grey (like WWDC's chapter lists). */
export const Chapters: React.FC<{ at: number; since: number; dark?: number }> = ({ at, since, dark = 0 }) => {
  const f = useCurrentFrame();
  const on = ramp(f, since, SLOW);
  const ink = interpolateColors(dark, [0, 1], [C.ink, C.inkDark]);
  const mute = interpolateColors(dark, [0, 1], [C.mute, C.muteDark]);
  return (
    <div style={{ position: 'absolute', left: WIN.x, top: WIN.y + WIN.h + 50, display: 'flex', gap: 40, font: '600 34px/1 "Instrument Sans"', letterSpacing: '-0.01em' }}>
      {CHAPTERS.map((c, i) => (
        <span key={c} style={{ color: i === at ? interpolateColors(on, [0, 1], [mute, ink]) : i === at - 1 ? interpolateColors(on, [0, 1], [ink, mute]) : mute }}>{c}</span>
      ))}
    </div>
  );
};

export const Ground: React.FC<{ dark?: number; children?: React.ReactNode }> = ({ dark = 0, children }) => (
  <AbsoluteFill style={{ background: interpolateColors(dark, [0, 1], [C.ground, C.groundDark]) }}>{children}</AbsoluteFill>
);

export { meta };
