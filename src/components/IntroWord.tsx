import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {COLORS, FONTS} from '../palette';
import {LOADED_FONTS} from '../fonts';
import {TypewriterText} from './TypewriterText';

interface IntroWordProps {
  text: string;
  startFrame: number;
  endFrame: number;
  /** substring to render in accent orange, e.g. "AI" */
  accentSubstring?: string;
  charStagger?: number;
  baseColor?: string;
}

export const IntroWord: React.FC<IntroWordProps> = ({
  text,
  startFrame,
  endFrame,
  accentSubstring,
  charStagger = 2.2,
  baseColor = COLORS.grey,
}) => {
  const frame = useCurrentFrame();

  const fadeOutStart = endFrame - 10;
  const opacity = interpolate(
    frame,
    [startFrame - 1, startFrame, fadeOutStart, endFrame],
    [0, 1, 1, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  if (frame < startFrame - 1 || frame > endFrame) return null;

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
      }}
    >
      <div
        style={{
          fontFamily: LOADED_FONTS.poppins ?? FONTS.wordmark,
          fontWeight: 400,
          fontSize: 44,
          color: baseColor,
          letterSpacing: 0.5,
        }}
      >
        <TypewriterText
          text={text}
          startFrame={startFrame}
          charStagger={charStagger}
          mutedSubstring={accentSubstring}
          mutedColor={COLORS.accentOrange}
        />
      </div>
    </AbsoluteFill>
  );
};
