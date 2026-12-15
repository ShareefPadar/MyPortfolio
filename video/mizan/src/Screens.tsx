// Scenes 5 to 7: exact captures of Mizan's partner portal. The screen builds section by section; then one
// screen goes through every setting of Mizan's View menu (theme, appearance, language, density, stress
// mode), each switched by Mizan's own segmented control; then Show the craft measures a form.
import React from 'react';
import { Img, interpolateColors, staticFile, useCurrentFrame } from 'remotion';
import { ARABIC, BASE, C, CAPTION_Y, Cap, FAST, Fill, K, Rect, SLOW, WIN, Window, Words, centre, cues, ease, meta, ramp, spring, swift } from './kit';

// ---------- 5. The partner home, section by section ----------
export const Screen: React.FC = () => {
  const f = useCurrentFrame();
  const S = cues.screen;
  const rise = ramp(f, S.window, SLOW + 6, 1, 0, ease);
  const order: (keyof typeof meta.homeSecs)[] = ['title', 'kn', 'chart', 'action'];
  return (
    <Fill color={C.ground}>
      <Window style={{ transform: `translateY(${rise * 120}px) scale(${1 - rise * 0.06})`, opacity: 1 - rise }}>
        <Cap name="home-base" />
        {order.map((k, i) => {
          const r: Rect = meta.homeSecs[k], at = S.sections[i];
          return (
            <div key={k} style={{ position: 'absolute', left: r.x * K, top: r.y * K, width: r.w * K, height: r.h * K, overflow: 'hidden', opacity: ramp(f, at, FAST), transform: `translateY(${ramp(f, at, BASE + 4, -28, 0, spring)}px)` }}>
              <Img src={staticFile('caps/home.png')} style={{ position: 'absolute', left: -r.x * K, top: -r.y * K, width: WIN.w, height: WIN.h, maxWidth: 'none' }} />
            </div>
          );
        })}
      </Window>
      <Words text="Screens people use all day" at={S.caption} out={S.captionOut} size={58} style={{ left: WIN.x, top: CAPTION_Y }} />
    </Fill>
  );
};

// ---------- 6. One screen, every setting ----------
type Setting = { label: string; options: string[]; at: number; flips: number[]; ar?: boolean };
const F = cues.flex;
const SETTINGS: Setting[] = [
  { label: 'Theme', options: ['Coral', 'Graphite'], at: F.labels[0], flips: [F.graphite, F.coral] },
  { label: 'Appearance', options: ['Light', 'Dark'], at: F.labels[1], flips: [F.dark] },
  { label: 'Language', options: ['English', 'العربية'], at: F.labels[2], flips: [F.arabic], ar: true },
  { label: 'Density', options: ['Comfortable', 'Compact'], at: F.labels[3], flips: [F.compact] },
  { label: 'Stress mode', options: ['Off', 'On'], at: F.labels[4], flips: [F.stress] },
];

/** Mizan's segmented control, as markup; which option is checked follows the flips. */
const Segmented: React.FC<{ s: Setting; dark: boolean; until: number }> = ({ s, dark, until }) => {
  const f = useCurrentFrame();
  const picked = s.flips.filter((x) => f >= x).length % 2;
  const o = Math.min(ramp(f, s.at + 4, BASE), 1 - ramp(f, until - 4, FAST));
  const y = ramp(f, s.at + 4, BASE + 3, 24, 0, spring);
  return (
    <div data-theme="coral" data-mode={dark ? 'dark' : 'light'} style={{ position: 'absolute', left: WIN.x + 470, top: CAPTION_Y + 4, opacity: o, transform: `translateY(${y}px)`, background: 'transparent' }}>
      <div style={{ zoom: 2.5 }}>
        <div className="m-segmented" role="radiogroup" aria-label={s.label}>
          {s.options.map((opt, i) => (
            <button key={opt} type="button" role="radio" className="m-segmented-option" aria-checked={i === picked ? 'true' : 'false'} style={s.ar && i === 1 ? { fontFamily: ARABIC } : undefined}>{opt}</button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Flex: React.FC = () => {
  const f = useCurrentFrame();
  const dark = ramp(f, F.dark, SLOW + 4, 0, 1, ease);
  const ink = interpolateColors(dark, [0, 1], [C.ink, C.inkDark]);
  // Theme: Graphite wipes in from the left, then Coral wipes back
  const wipe = (at: number) => `inset(0 ${ramp(f, at, 10, 100, 0, swift)}% 0 0)`;
  // Appearance: a circle opens from the View button
  const v = centre(meta.view, 0.5, 0.5), vx = v.x - WIN.x, vy = v.y - WIN.y;
  const circle = `circle(${ramp(f, F.dark, 14, 0, 1900, swift)}px at ${vx}px ${vy}px)`;
  // Language: the window turns over, and comes back the other way round
  const turn = f < F.arabic ? 0 : f < F.arabic + 7 ? ramp(f, F.arabic, 7, 0, 90, swift) : ramp(f, F.arabic + 7, 9, -90, 0, ease);
  // Density: lean in on the sidebar and key numbers, where the spacing changes
  const lean = Math.min(ramp(f, F.compact - 14, 12, 0, 1, ease), 1 - ramp(f, F.compact + 30, 14, 0, 1, ease));
  // Stress: a glitch of a few frames, then lean in on the key numbers
  const stressOn = f >= F.stress && (f >= F.stress + 6 || (f - F.stress) % 4 < 2);
  const kn: Rect = meta.knAr;
  const stressLean = ramp(f, F.stress + 12, 14, 0, 1, ease);
  const zoom = 1 + lean * 0.5 + stressLean * 0.32;
  // in Arabic the sidebar is on the right: lean in on it and the key numbers beside it
  const origin = f < F.stress ? `${WIN.w}px 0px` : `${(kn.x + kn.w / 2) * K}px ${(kn.y + kn.h / 2) * K}px`;
  const settingEnds = [F.labels[1], F.labels[2], F.labels[3], F.labels[4], F.allAtOnce];

  return (
    <Fill color={interpolateColors(dark, [0, 1], [C.ground, C.groundDark])}>
      <div style={{ position: 'absolute', inset: 0, perspective: 2600 }}>
        <Window dark={dark} style={{ transform: `rotateY(${turn}deg)` }}>
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: origin }}>
            {f < F.arabic + 7 ? (
              <>
                <Cap name="home" />
                {f >= F.graphite && f < F.coral + 10 && <Cap name="flex-graphite" style={{ clipPath: wipe(F.graphite) }} />}
                {f >= F.coral && f < F.coral + 10 && <Cap name="home" style={{ clipPath: wipe(F.coral) }} />}
                {f >= F.dark && <Cap name="flex-dark" style={{ clipPath: circle }} />}
              </>
            ) : (
              <>
                <Cap name={f < F.compact ? 'flex-dark-ar' : 'flex-dark-ar-compact'} />
                {f >= F.compact && f < F.compact + FAST && <Cap name="flex-dark-ar" opacity={1 - ramp(f, F.compact, FAST)} />}
                {stressOn && <Cap name="flex-dark-ar-compact-stress" />}
              </>
            )}
          </div>
        </Window>
      </div>
      {SETTINGS.map((s, i) => (
        <React.Fragment key={s.label}>
          <Words text={s.label} at={s.at} out={settingEnds[i] - 5} size={58} color={ink} style={{ left: WIN.x, top: CAPTION_Y }} />
          <Segmented s={s} dark={dark > 0.5} until={settingEnds[i]} />
        </React.Fragment>
      ))}
      <Words text="All at once." at={F.allAtOnce} out={953} size={58} color={ink} style={{ left: WIN.x, top: CAPTION_Y }} />
    </Fill>
  );
};

// ---------- 7. Measured: Show the craft draws its guides over the Add product form ----------
export const Measured: React.FC = () => {
  const f = useCurrentFrame();
  const M = cues.measured;
  const z = ramp(f, M.zoom, 16, 1, 1.75, ease);
  return (
    <Fill color={C.ground}>
      <Window>
        <div style={{ position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: `${930 * K}px ${190 * K}px` }}>
          <Cap name="add" />
          {M.bands.map((at, i) => (
            <Cap key={at} name="add-craft" style={{ clipPath: `inset(${i * 25}% ${ramp(f, at, 9, 100, 0, swift)}% ${100 - (i + 1) * 25}% 0)` }} />
          ))}
        </div>
      </Window>
      <Words text="Measured to the pixel" at={M.caption} out={M.captionOut} size={58} style={{ left: WIN.x, top: CAPTION_Y }} />
    </Fill>
  );
};
