import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {EASE} from '../palette';

interface TypewriterTextProps {
  text: string;
  startFrame: number;
  /** frames between each character reveal */
  charStagger?: number;
  style?: React.CSSProperties;
  /** wraps a substring (matched literally) in a dimmer/muted color */
  mutedSubstring?: string;
  mutedColor?: string;
  cursor?: boolean;
}

/**
 * Renders text that appears character-by-character (used for "operations",
 * "agentic AI copilots", "Stanley"/"Marie" wordmarks, and typewriter phrases).
 * Each letter fades + rises slightly into place rather than snapping in.
 */
export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  startFrame,
  charStagger = 1.6,
  style,
  mutedSubstring,
  mutedColor,
  cursor = false,
}) => {
  const frame = useCurrentFrame();
  const chars = text.split('');
  const mutedStart = mutedSubstring ? text.indexOf(mutedSubstring) : -1;
  const mutedEnd = mutedStart >= 0 ? mutedStart + (mutedSubstring?.length ?? 0) : -1;

  const totalRevealFrames = chars.length * charStagger;
  const lastCharLocal = frame - startFrame - (chars.length - 1) * charStagger;
  const showCursor =
    cursor && frame >= startFrame && lastCharLocal < 10 && frame < startFrame + totalRevealFrames + 14;

  return (
    <span style={style}>
      {chars.map((ch, i) => {
        const charStart = startFrame + i * charStagger;
        const local = frame - charStart;
        const opacity = interpolate(local, [0, 6], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE.standard,
        });
        const y = interpolate(local, [0, 6], [4, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASE.standard,
        });
        const isMuted = mutedStart >= 0 && i >= mutedStart && i < mutedEnd;
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity,
              transform: `translateY(${y}px)`,
              color: isMuted ? mutedColor : undefined,
              whiteSpace: 'pre',
            }}
          >
            {ch}
          </span>
        );
      })}
      {showCursor && (
        <span style={{display: 'inline-block', opacity: 0.8, marginLeft: 2}}>|</span>
      )}
    </span>
  );
};
