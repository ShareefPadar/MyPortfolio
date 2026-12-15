// One template for the case-study films, in the style of the Almosafer film: a problem line, then the
// project's own screens with marks, push-ins and wipes, then an end card that says what the project is.
// A film is a list of scenes (see films.ts); each scene runs in its own Sequence, so its frames start at 0.
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Box, Ground, Lines, Mark, S, Shot, State, Tag, Wipe, fadeUp, ramp } from './kit';

export type MarkSpec = { b: Box; at: number; out?: number; n?: string; dashed?: boolean; pulse?: boolean };
export type Img = { src: string; w: number; h: number };
export type Scene =
  | { type: 'title'; len: number; tag: string; lines: string[]; sub?: string[]; size?: number }
  | {
      type: 'shot'; len: number; img: Img; tag: string; lines: string[]; sub?: string[]; subAt?: number;
      marks?: MarkSpec[]; push?: { b: Box; at: number; z: number }; wipe?: Img & { at: number; state?: boolean };
      then?: { at: number; lines: string[]; sub?: string[] }; // a second caption, after a wipe
      radius?: number; maxW?: number; maxH?: number;
    }
  | { type: 'end'; len: number; lines: string[]; sub?: string; tag: string };
export type FilmSpec = { id: string; scenes: Scene[] };
export const filmLength = (s: FilmSpec) => s.scenes.reduce((n, x) => n + x.len, 0) + 14; // ends on plain paper, as frame 0

const OUT = 10; // frames each scene takes to leave

const Title: React.FC<{ s: Extract<Scene, { type: 'title' }> }> = ({ s }) => (
  <>
    <Tag text={s.tag} at={4} out={s.len - OUT} x={160} y={330} />
    <Lines lines={s.lines} at={8} out={s.len - OUT} size={s.size ?? 112} x={154} y={380} />
    {s.sub && <Lines lines={s.sub} at={26} out={s.len - OUT + 2} size={46} weight={500} color={S.mute} x={160} y={380 + (s.size ?? 112) * 1.12 * s.lines.length + 40} />}
  </>
);

const ShotScene: React.FC<{ s: Extract<Scene, { type: 'shot' }> }> = ({ s }) => {
  const f = useCurrentFrame();
  const maxW = s.maxW ?? 1180, maxH = s.maxH ?? 900;
  const scale = Math.min(maxW / s.img.w, maxH / s.img.h);
  const iw = s.img.w * scale, ih = s.img.h * scale;
  const narrow = iw < 900;
  const x = narrow ? 300 + (520 - Math.min(iw, 520)) / 2 : 70 + (maxW - iw) / 2;
  const y = (1080 - ih) / 2;
  const col = Math.min(1390, x + iw + (narrow ? 130 : 70));
  const look = fadeUp(f, 0, s.len - OUT);
  // push-in: inside the frame, bring the box's centre to the frame's centre, never past the frame's edges
  let push: string | undefined;
  if (s.push) {
    const z = ramp(f, s.push.at, 18, 0, 1), Z = s.push.z;
    const P = { x: (s.push.b.x + s.push.b.w / 2) * scale, y: (s.push.b.y + s.push.b.h / 2) * scale };
    const tx = Math.min(0, Math.max(iw - iw * Z, iw / 2 - P.x * Z)), ty = Math.min(0, Math.max(ih - ih * Z, ih / 2 - P.y * Z));
    push = `translate(${tx * z}px, ${ty * z}px) scale(${1 + (Z - 1) * z})`;
  }
  const capOut = s.then ? s.then.at - 4 : s.len - OUT;
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, ...look }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Shot src={s.img.src} x={x} y={y} scale={scale} w={s.img.w} h={s.img.h} radius={s.radius} inner={push}>
            {s.wipe && <Wipe src={s.wipe.src} scale={scale} w={s.wipe.w} h={s.wipe.h} at={s.wipe.at} />}
            {s.marks?.map((m, i) => <Mark key={i} b={m.b} scale={scale} at={m.at} out={m.out} n={m.n} dashed={m.dashed} pulse={m.pulse} />)}
          </Shot>
        </div>
        {s.wipe?.state && <State x={col} y={60} at={4} flip={s.wipe.at + 4} />}
      </div>
      <Tag text={s.tag} at={4} out={s.len - OUT} x={col} y={120} />
      <Lines lines={s.lines} at={8} out={capOut} size={62} x={col} y={170} />
      {s.sub && <Lines lines={s.sub} at={s.subAt ?? 22} out={capOut} size={40} weight={500} color={S.mute} x={col} y={170 + 70 * s.lines.length + 30} />}
      {s.then && <Lines lines={s.then.lines} at={s.then.at} out={s.len - OUT} size={62} x={col} y={170} />}
      {s.then?.sub && <Lines lines={s.then.sub} at={s.then.at + 12} out={s.len - OUT} size={40} weight={500} color={S.mute} x={col} y={170 + 70 * s.then.lines.length + 30} />}
    </>
  );
};

const End: React.FC<{ s: Extract<Scene, { type: 'end' }> }> = ({ s }) => (
  <>
    <Lines lines={s.lines} at={4} out={s.len - OUT - 4} size={104} x={154} y={330} />
    {s.sub && <Lines lines={[s.sub]} at={14} out={s.len - OUT - 2} size={48} weight={500} color={S.mute} x={160} y={330 + 116 * s.lines.length + 36} />}
    <Tag text={s.tag} at={22} out={s.len - OUT} x={162} y={330 + 116 * s.lines.length + 130} />
  </>
);

export const Film: React.FC<{ spec: FilmSpec }> = ({ spec }) => {
  let at = 0;
  return (
    <Ground>
      {spec.scenes.map((s, i) => {
        const from = at;
        at += s.len;
        return (
          <Sequence key={i} from={from} durationInFrames={s.len} layout="none">
            <AbsoluteFill>
              {s.type === 'title' ? <Title s={s} /> : s.type === 'shot' ? <ShotScene s={s} /> : <End s={s} />}
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </Ground>
  );
};
