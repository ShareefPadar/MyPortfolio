// The Mizan film's own entry, so it renders without the captures the first film (src/Mizan.tsx) needs.
import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { FUSION_FPS, FUSION_LENGTH, Fusion } from './Film';

registerRoot(() => <Composition id="Fusion" component={Fusion} durationInFrames={FUSION_LENGTH} fps={FUSION_FPS} width={1920} height={1080} />);
