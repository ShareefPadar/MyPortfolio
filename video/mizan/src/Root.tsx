import React from 'react';
import { Composition } from 'remotion';
import { FPS, H, W } from './kit';
import { LENGTH, Mizan } from './Mizan';
import { ALMOSAFER_LEN, Almosafer } from './cases/Almosafer';
import { Film, filmLength } from './cases/Film';
import { FILMS } from './cases/films';

export const Root: React.FC = () => (
  <>
    <Composition id="Mizan" component={Mizan} durationInFrames={LENGTH} fps={FPS} width={W} height={H} />
    <Composition id="Almosafer" component={Almosafer} durationInFrames={ALMOSAFER_LEN} fps={FPS} width={W} height={H} />
    {FILMS.map((spec) => (
      <Composition key={spec.id} id={spec.id} component={() => <Film spec={spec} />} durationInFrames={filmLength(spec)} fps={FPS} width={W} height={H} />
    ))}
  </>
);
