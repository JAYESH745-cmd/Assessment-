import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TIMELINE, COLORS} from './palette';
import {Background} from './components/Background';
import {IntroWord} from './components/IntroWord';
import {SingleParticle, ConvergingParticles, MergedCircle} from './components/ParticleField';
import {RectangleCycle} from './components/RectangleFrames';
import {PersonaScene} from './components/PersonaScene';
import {STANLEY, MARIE} from './data/personas';

export const StanleyMarie: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <Background />

      <IntroWord
        text="operations"
        startFrame={TIMELINE.OPERATIONS_START}
        endFrame={TIMELINE.OPERATIONS_END}
      />

      <SingleParticle startFrame={TIMELINE.PARTICLE_SINGLE_START} endFrame={TIMELINE.PARTICLE_SINGLE_END} />

      <IntroWord
        text="agentic AI copilots"
        startFrame={TIMELINE.AGENTIC_START}
        endFrame={TIMELINE.AGENTIC_END}
        accentSubstring="AI"
      />

      <ConvergingParticles startFrame={TIMELINE.CONVERGE_START} endFrame={TIMELINE.CONVERGE_END} />

      <MergedCircle startFrame={TIMELINE.MERGE_CIRCLE_START} visibleUntil={TIMELINE.RECTANGLE_START + 4} />

      <RectangleCycle startFrame={TIMELINE.RECTANGLE_START} endFrame={TIMELINE.RECTANGLE_END} />

      <PersonaScene
        personaA={STANLEY}
        personaB={MARIE}
        startFrame={TIMELINE.STANLEY_START}
        switchFrame={TIMELINE.MARIE_START}
        endFrame={TIMELINE.END}
      />
    </AbsoluteFill>
  );
};
