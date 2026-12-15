// Almosafer audit, 14 s, silent: the homepage's three ways to start a search, then one; the room card's
// two equal reds, then one primary action. Both screens are the study's own before and after images.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Ground, Lines, Mark, S, Shot, State, Tag, Wipe, fadeUp, ramp } from './kit';

export const ALMOSAFER_LEN = 420;

const HOME = { w: 1400, h: 952, scale: 0.93, x: 70, y: 110 };
const ROOM = { w: 375, h: 768, scale: 1.18, x: 470, y: 70 };
const COL = 1440; // the text column
const RCOL = 1230; // the text column beside the room card

export const Almosafer: React.FC = () => {
  const f = useCurrentFrame();
  const homeOut = 168, roomAt = 176, endAt = 316;
  const home = fadeUp(f, 8, homeOut);
  const room = fadeUp(f, roomAt, endAt - 6);
  // push in on the button row, where the two reds are
  const z = ramp(f, roomAt + 22, 18, 0, 1);
  const P = { x: ROOM.x + 227 * ROOM.scale, y: ROOM.y + 735 * ROOM.scale }, Z = 2.1, T = { x: 640, y: 600 };
  const push = `translate(${(T.x - P.x * Z) * z}px, ${(T.y - P.y * Z) * z}px) scale(${1 + (Z - 1) * z})`;
  return (
    <Ground>
      {/* 1. The homepage: count the ways in, then one */}
      {f < homeOut + 12 && (
        <div style={{ position: 'absolute', inset: 0, ...home }}>
          <Shot src="work/almosafer-homepage-before.png" x={HOME.x} y={HOME.y} scale={HOME.scale} w={HOME.w} h={HOME.h}>
            <Wipe src="work/almosafer-homepage-after.png" scale={HOME.scale} w={HOME.w} h={HOME.h} at={100} />
            <Mark b={{ x: 268, y: 74, w: 220, h: 28 }} scale={HOME.scale} at={36} out={96} n="1" />
            <Mark b={{ x: 245, y: 249, w: 288, h: 36 }} scale={HOME.scale} at={50} out={96} n="2" />
            <Mark b={{ x: 270, y: 420, w: 860, h: 78 }} scale={HOME.scale} at={64} out={96} n="3" />
            <Mark b={{ x: 386, y: 121, w: 628, h: 64 }} scale={HOME.scale} at={120} n="1" />
            <Mark b={{ x: 627, y: 380, w: 145, h: 58 }} scale={HOME.scale} at={130} pulse />
          </Shot>
          <State x={HOME.x} y={50} at={10} flip={104} />
        </div>
      )}
      <Tag text="Almosafer · homepage" at={6} out={homeOut - 6} x={COL} y={120} />
      <Lines lines={['Count the ways', 'to start a', 'flight search.']} at={10} out={92} size={62} x={COL} y={170} />
      <Lines lines={['Three, at the', 'same weight.']} at={72} out={92} size={42} weight={500} color={S.mute} x={COL} y={400} />
      <Lines lines={['After: one', 'way in, and', 'one search.']} at={106} out={homeOut - 6} size={62} x={COL} y={170} />

      {/* 2. The room card: two reds, then one primary action */}
      {f >= roomAt && (
        <div style={{ position: 'absolute', inset: 0, ...room }}>
          <div style={{ position: 'absolute', inset: 0, transformOrigin: '0 0', transform: push }}>
          <Shot src="work/almosafer-room-before.png" x={ROOM.x} y={ROOM.y} scale={ROOM.scale} w={ROOM.w} h={ROOM.h} radius={28}>
            <Wipe src="work/almosafer-room-after.png" scale={ROOM.scale} w={397} h={771} at={252} />
            <Mark b={{ x: 113, y: 703, w: 149, h: 45 }} scale={ROOM.scale} at={206} out={248} pad={6} pulse />
            <Mark b={{ x: 248, y: 740, w: 93, h: 30 }} scale={ROOM.scale} at={212} out={248} pad={6} pulse />
            <Mark b={{ x: 250, y: 740, w: 92, h: 30 }} scale={ROOM.scale} at={270} pad={6} />
            <Mark b={{ x: 75, y: 702, w: 226, h: 48 }} scale={ROOM.scale} at={280} pad={6} dashed />
          </Shot>
          </div>
          <State x={RCOL} y={60} at={roomAt + 4} flip={256} />
        </div>
      )}
      <Tag text="Almosafer · choosing a room" at={roomAt + 4} out={endAt - 8} x={RCOL} y={120} />
      <Lines lines={['Two buttons,', 'the same red.']} size={68} at={roomAt + 10} out={248} x={RCOL} y={170} />
      <Lines lines={['Which one', 'books the room?']} at={214} out={248} size={42} weight={500} color={S.mute} x={RCOL} y={350} />
      <Lines lines={['One primary', 'action: Select.']} size={68} at={258} out={endAt - 8} x={RCOL} y={170} />
      <Lines lines={['Show rooms becomes', 'a ghost button.']} at={282} out={endAt - 8} size={42} weight={500} color={S.mute} x={RCOL} y={350} />

      {/* 3. End: what the rule was, and what this is */}
      <Lines lines={['Layout only.']} at={endAt + 4} out={390} size={120} x={160} y={350} />
      <Lines lines={['Same brand, same colours, same type.']} at={endAt + 12} out={392} size={52} weight={500} color={S.mute} x={164} y={510} />
      <Tag text="Almosafer · a self-initiated audit, not shipped" at={endAt + 20} out={394} x={166} y={620} />
    </Ground>
  );
};
