import React from 'react';
import { Composition } from 'remotion';
import { FPS, H, W } from './kit';
import { LENGTH, Mizan } from './Mizan';

export const Root: React.FC = () => (
  <Composition id="Mizan" component={Mizan} durationInFrames={LENGTH} fps={FPS} width={W} height={H} />
);
