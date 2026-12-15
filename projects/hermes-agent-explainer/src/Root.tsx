import React from 'react';
import {Composition} from 'remotion';
import {HermesExplainer} from './HermesExplainer';

export const Root: React.FC = () => (
  <Composition
    id="HermesExplainer"
    component={HermesExplainer}
    durationInFrames={1200}
    fps={30}
    width={1080}
    height={1920}
  />
);