import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {COLORS, FONTS} from '../palette';
import {LOADED_FONTS} from '../fonts';

interface TypewriterWordsProps {
  text: string;
  startFrame: number;
  wordStagger?: number;
  style?: React.CSSProperties;
}

export const TypewriterWords: React.FC<TypewriterWordsProps> = ({
  text,
  startFrame,
  wordStagger = 4,
  style,
}) => {
  const frame = useCurrentFrame();
  const words = text.split(' ');

  return (
    <div
      style={{
        fontFamily: LOADED_FONTS.archivoNarrow ?? FONTS.narrative,
        fontWeight: 400,
        fontSize: 17,
        color: COLORS.white,
        lineHeight: 1.4,
        maxWidth: 340,
        ...style,
      }}
    >
      {words.map((word, i) => {
        const wStart = startFrame + i * wordStagger;
        const local = frame - wStart;
        const opacity = interpolate(local, [0, 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <span key={i} style={{opacity}}>
            {word}{' '}
          </span>
        );
      })}
    </div>
  );
};
