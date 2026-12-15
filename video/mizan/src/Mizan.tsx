// The whole video: seven beats, about 38 seconds, silent, made to loop.
import React from 'react';
import { AbsoluteFill, Freeze, Sequence, useCurrentFrame } from 'remotion';
import { Button, BUTTON_LEN } from './Button';
import { C, Ground, MizanCSS, SLOW, WIN, ramp } from './kit';
import { CRAFT_LEN, Craft, MODES_LEN, Modes, SCREENS_LEN, Screens } from './Screens';

export const END_LEN = 120;
const at = { button: 0, screens: BUTTON_LEN, craft: BUTTON_LEN + SCREENS_LEN, modes: BUTTON_LEN + SCREENS_LEN + CRAFT_LEN };
const endAt = at.modes + MODES_LEN;
export const LENGTH = endAt + END_LEN;

/** Beat 7: the name, one line, the address. Held, then a fade back to the first frame so the loop is clean. */
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Ground>
        <div style={{ position: 'absolute', left: WIN.x, top: 380, color: C.ink }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 36, font: '600 120px/1 "Instrument Sans"', letterSpacing: '-0.02em' }}>
            Mizan
            <span lang="ar" dir="rtl" style={{ font: '600 96px/1 "IBM Plex Sans Arabic"', letterSpacing: 0, color: C.secondary }}>ميزان</span>
          </div>
          <div style={{ marginTop: 40, font: '400 48px/1.3 "Instrument Sans"', color: C.secondary }}>A design system for B2B products</div>
          <div style={{ marginTop: 18, font: '400 36px/1.3 "Instrument Sans"', color: C.secondary }}>mizan.shareefpadar.com</div>
        </div>
      </Ground>
      <AbsoluteFill style={{ opacity: ramp(f, END_LEN - SLOW, SLOW) }}>
        <Freeze frame={0}><Button /></Freeze>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Mizan: React.FC = () => (
  <AbsoluteFill>
    <MizanCSS />
    <Sequence from={at.button} durationInFrames={BUTTON_LEN}><Button /></Sequence>
    <Sequence from={at.screens} durationInFrames={SCREENS_LEN}><Screens /></Sequence>
    <Sequence from={at.craft} durationInFrames={CRAFT_LEN}><Craft /></Sequence>
    <Sequence from={at.modes} durationInFrames={MODES_LEN}><Modes /></Sequence>
    <Sequence from={endAt} durationInFrames={END_LEN}><End /></Sequence>
  </AbsoluteFill>
);
