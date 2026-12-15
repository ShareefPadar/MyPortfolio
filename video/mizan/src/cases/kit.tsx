// Shared pieces for the case-study films: short, silent loops that show what a project changed.
// They wear the portfolio's own look (Geist, the paper ground, the site's blue for marks), so they read as
// part of the page they sit on. Every screen in them is the project's own image or prototype.
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Img, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from 'remotion';
import '@fontsource/geist/400.css';
import '@fontsource/geist/500.css';
import '@fontsource/geist/600.css';
import { ease, ramp, spring, swift } from '../kit';

export { ease, ramp, spring, swift };
export const S = {
  paper: '#F0EFF4', // --color-paper
  panel: '#E4E3EA', // --color-panel
  ink: '#14140F', // --color-ink
  mute: '#5E5D66',
  blue: '#1E45FB', // --color-blue: the marks
};
export const GEIST = '"Geist"';

export const Fonts: React.FC = () => {
  const [handle] = useState(() => delayRender('Geist'));
  useEffect(() => {
    Promise.all(['400', '500', '600'].map((w) => document.fonts.load(`${w} 40px "Geist"`))).then(() => continueRender(handle));
  }, [handle]);
  return null;
};

export const Ground: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: S.paper }}>
    <Fonts />
    {children}
  </AbsoluteFill>
);

/** Lines of words that rise into place through a mask, and leave upwards at `out`. */
export const Lines: React.FC<{ lines: string[]; at: number; out?: number; size?: number; weight?: number; color?: string; x: number; y: number; gap?: number }> = ({
  lines, at, out, size = 52, weight = 600, color = S.ink, x, y, gap = 1.12,
}) => {
  const f = useCurrentFrame();
  let k = 0;
  return (
    <div style={{ position: 'absolute', left: x, top: y, font: `${weight} ${size}px/${gap} ${GEIST}`, letterSpacing: '-0.025em', color }}>
      {lines.map((line, li) => (
        <div key={li} style={{ display: 'flex', gap: `0 ${size * 0.26}px`, whiteSpace: 'nowrap' }}>
          {line.split(' ').map((w, wi) => {
            const i = k++;
            const inY = ramp(f, at + i * 2, 9, 110, 0, ease);
            const outY = out === undefined ? 0 : ramp(f, out + i, 7, 0, -110, swift);
            return (
              <span key={wi} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: size * 0.14, marginBottom: -size * 0.14 }}>
                <span style={{ display: 'inline-block', transform: `translateY(${inY + outY}%)` }}>{w}</span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** A small label in the site's mono voice. */
export const Tag: React.FC<{ text: string; at: number; out?: number; x: number; y: number; color?: string }> = ({ text, at, out, x, y, color = S.mute }) => (
  <Lines lines={[text]} at={at} out={out} size={26} weight={500} color={color} x={x} y={y} />
);

/** An image shown at a scale inside a rounded frame. Marks inside are given in the image's own pixels. */
export type Box = { x: number; y: number; w: number; h: number };
export const Shot: React.FC<{ src: string; x: number; y: number; scale: number; w: number; h: number; style?: React.CSSProperties; children?: React.ReactNode; radius?: number; inner?: string }> = ({
  src, x, y, scale, w, h, style, children, radius = 14, inner,
}) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w * scale, height: h * scale, borderRadius: radius, overflow: 'hidden', boxShadow: '0 0 0 1px rgba(20,20,15,.08), 0 24px 60px rgba(20,20,15,.14)', ...style }}>
    {/* inner: a camera move inside the frame (push-in), so the frame itself stays put */}
    <div style={{ position: 'absolute', inset: 0, transformOrigin: '0 0', transform: inner }}>
      <Img src={staticFile(src)} style={{ position: 'absolute', left: 0, top: 0, width: w * scale, maxWidth: 'none' }} />
      {children}
    </div>
  </div>
);

/** A second image over the first, revealed left to right from `at`, with the edge drawn in blue. */
export const Wipe: React.FC<{ src: string; scale: number; w: number; h: number; at: number; len?: number }> = ({ src, scale, w, h, at, len = 16 }) => {
  const f = useCurrentFrame();
  const p = ramp(f, at, len, 0, 100, swift);
  if (p <= 0) return null;
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - p}% 0 0)` }}>
        <Img src={staticFile(src)} style={{ position: 'absolute', left: 0, top: 0, width: w * scale, maxWidth: 'none' }} />
      </div>
      {p < 100 && <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${p}%`, width: 4, marginLeft: -2, background: S.blue }} />}
    </>
  );
};

/** A blue outline that lands on a part of the screen, with an optional number. Coordinates in image pixels. */
export const Mark: React.FC<{ b: Box; scale: number; at: number; out?: number; n?: string; pad?: number; dashed?: boolean; pulse?: boolean }> = ({ b, scale, at, out, n, pad = 8, dashed, pulse }) => {
  const f = useCurrentFrame();
  const o = Math.min(ramp(f, at, 5), out === undefined ? 1 : 1 - ramp(f, out, 5));
  if (o <= 0) return null;
  const s = ramp(f, at, 10, 1.12, 1, spring) * (pulse ? 1 + 0.03 * Math.max(0, Math.sin(((f - at) / 15) * Math.PI)) : 1);
  return (
    <div style={{ position: 'absolute', left: b.x * scale - pad, top: b.y * scale - pad, width: b.w * scale + pad * 2, height: b.h * scale + pad * 2, opacity: o, transform: `scale(${s})` }}>
      <div style={{ position: 'absolute', inset: 0, border: `4px ${dashed ? 'dashed' : 'solid'} ${S.blue}`, borderRadius: 12, background: 'rgba(30,69,251,.06)' }} />
      {n && (
        <div style={{ position: 'absolute', left: -18, top: -18, width: 40, height: 40, borderRadius: 20, background: S.blue, color: '#fff', font: `600 24px/40px ${GEIST}`, textAlign: 'center' }}>{n}</div>
      )}
    </div>
  );
};

/** A "Before" / "After" chip that flips at `flip`. */
export const State: React.FC<{ x: number; y: number; at: number; flip: number; out?: number }> = ({ x, y, at, flip, out }) => {
  const f = useCurrentFrame();
  const o = Math.min(ramp(f, at, 6), out === undefined ? 1 : 1 - ramp(f, out, 6));
  const after = f >= flip;
  const pop = after ? ramp(f, flip, 8, 1.15, 1, spring) : 1;
  return (
    <div style={{ position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${pop})`, transformOrigin: 'left center', padding: '8px 16px', borderRadius: 999, background: after ? S.blue : S.ink, color: '#fff', font: `600 24px/1 ${GEIST}` }}>
      {after ? 'After' : 'Before'}
    </div>
  );
};

export const fadeUp = (f: number, at: number, out?: number) => {
  const i = ramp(f, at, 12, 0, 1, ease), o = out === undefined ? 0 : ramp(f, out, 10, 0, 1, swift);
  return { opacity: i * (1 - o), transform: `translateY(${(1 - i) * 60 - o * 40}px)` };
};
export { interpolate };
