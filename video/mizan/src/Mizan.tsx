// The whole film: eight scenes on one timeline (src/cues.json), 40 seconds at 120 BPM, with its own
// music and sound effects (scripts/audio.py), made to loop: the last frame is the first.
import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from 'remotion';
import { ButtonScene, Multiply, Open, States } from './Intro';
import { ARABIC, C, Fill, MizanCSS, Words, cues, ramp, swift } from './kit';
import { Flex, Measured, Screen } from './Screens';

export const LENGTH = cues.length;

// ---------- 8. End: coral opens from the middle; the name, one line, the address; then plain coral ----------
const End: React.FC = () => {
  const f = useCurrentFrame();
  const E = cues.end;
  const r = ramp(f, E.circle, 12, 0, 1200, swift);
  return (
    <Fill color={C.ground}>
      <AbsoluteFill style={{ background: C.coral, clipPath: `circle(${r}px at 960px 540px)` }}>
        <Words text="Mizan" at={E.title} out={E.out} size={200} color="#fff" tracking="-0.035em" style={{ left: 160, top: 300 }} />
        <Words text="ميزان" at={E.title + 4} out={E.out + 2} size={150} color={C.coral200} font={ARABIC} dir="rtl" tracking="0" style={{ left: 820, top: 330 }} />
        <Words text="A design system for B2B products" at={E.line} out={E.out + 4} size={58} color="#fff" stagger={2} style={{ left: 166, top: 590 }} />
        <Words text="mizan.shareefpadar.com" at={E.line + 6} out={E.out + 6} size={40} weight={400} color={C.coral200} style={{ left: 168, top: 680 }} />
      </AbsoluteFill>
    </Fill>
  );
};

const SCENES: [keyof typeof cues.scenes, React.FC][] = [
  ['open', Open], ['button', ButtonScene], ['states', States], ['multiply', Multiply],
  ['screen', Screen], ['flex', Flex], ['measured', Measured], ['end', End],
];

export const Mizan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <MizanCSS />
      <Audio src={staticFile('audio/mizan.wav')} />
      {SCENES.map(([key, Scene]) => {
        const [a, b] = cues.scenes[key];
        return f >= a && f < b ? <Scene key={key} /> : null;
      })}
    </AbsoluteFill>
  );
};
