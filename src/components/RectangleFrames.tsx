import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {COLORS, FONTS, EASE, CENTER} from '../palette';
import {LOADED_FONTS} from '../fonts';
import {TypewriterText} from './TypewriterText';

const RECT_SIZES: Array<[number, number]> = [
  [640, 320],
  [500, 250],
  [360, 180],
  [220, 110],
];

interface LoadingDotsProps {
  startFrame: number;
  duration: number;
}

export const LoadingDots: React.FC<LoadingDotsProps> = ({startFrame, duration}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  if (local < 0 || local > duration) return null;

  // Guard against non-monotonic interpolate ranges when duration is small.
  const fadeOutStart = Math.max(5, duration - 6);

  const groupOpacity = interpolate(local, [0, 4, fadeOutStart, duration], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{display: 'flex', gap: 10, opacity: groupOpacity}}>
      {[0, 1, 2].map((i) => {
        const bounce = Math.sin((local - i * 4) * 0.4);
        const y = Math.max(0, bounce) * -5;
        return (
          <div
            key={i}
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: COLORS.grey,
              transform: `translateY(${y}px)`,
            }}
          />
        );
      })}
    </div>
  );
};

interface PhraseTypewriterProps {
  phrase: string;
  mutedSubstring: string;
  startFrame: number;
  duration: number;
}

const PhraseTypewriter: React.FC<PhraseTypewriterProps> = ({
  phrase,
  mutedSubstring,
  startFrame,
  duration,
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  if (local < 0 || local > duration) return null;

  const fadeOutStart = Math.max(duration - 8, 4);
  const opacity = interpolate(local, [0, 4, fadeOutStart, duration], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        opacity,
        fontFamily: LOADED_FONTS.inter ?? FONTS.body,
        fontSize: 26,
        fontWeight: 500,
        color: COLORS.white,
        whiteSpace: 'nowrap',
      }}
    >
      <TypewriterText
        text={phrase}
        startFrame={startFrame}
        charStagger={0.75}
        mutedSubstring={mutedSubstring}
        mutedColor={COLORS.greyDim}
      />
    </div>
  );
};

interface RectangleCycleProps {
  startFrame: number;
  endFrame: number;
}

/**
 * Nested concentric rectangle outlines with typewriter phrases cycling inside,
 * which near the end tilt into 3D perspective and collapse into a point.
 */
export const RectangleCycle: React.FC<RectangleCycleProps> = ({startFrame, endFrame}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame || frame > endFrame + 4) return null;

  const local = frame - startFrame;
  const totalDuration = endFrame - startFrame;

  const dotsStart = 0;
  const dotsDuration = 10;
  const phraseAreaStart = dotsStart + dotsDuration;
  const tiltStart = totalDuration - 22;
  const phraseAreaDuration = tiltStart - phraseAreaStart;
  const perPhrase = phraseAreaDuration / 3;

  // Group fade-in for the rectangles themselves.
  const groupOpacity = interpolate(local, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3D tilt + collapse in the final ~22 frames.
  const tiltLocal = local - tiltStart;
  const rotateX = interpolate(tiltLocal, [0, 22], [0, 35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE.inOut,
  });
  const rotateY = interpolate(tiltLocal, [0, 22], [0, -28], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE.inOut,
  });
  const collapseScale = interpolate(tiltLocal, [10, 22], [1, 0.02], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE.inOut,
  });
  const collapseOpacity = interpolate(tiltLocal, [16, 22], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const phrases = [
    {text: 'amplify human intelligence', muted: 'intelligence'},
    {text: 'and strengthen every', muted: 'every'},
    {text: 'part of your lab', muted: 'your lab'},
  ];

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', perspective: 1000}}>
      <div
        style={{
          position: 'relative',
          opacity: groupOpacity * collapseOpacity,
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${collapseScale})`,
          transformStyle: 'preserve-3d',
        }}
      >
        {RECT_SIZES.map(([w, h], i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: -w / 2,
              top: -h / 2,
              width: w,
              height: h,
              border: `1px solid rgba(255,255,255,${0.5 - i * 0.1})`,
            }}
          />
        ))}
        <div
          style={{
            position: 'absolute',
            left: -RECT_SIZES[3][0] / 2,
            top: -RECT_SIZES[3][1] / 2,
            width: RECT_SIZES[3][0],
            height: RECT_SIZES[3][1],
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{position: 'absolute'}}>
            <LoadingDots startFrame={startFrame + dotsStart} duration={dotsDuration} />
          </div>
          {phrases.map((p, i) => (
            <div key={p.text} style={{position: 'absolute'}}>
              <PhraseTypewriter
                phrase={p.text}
                mutedSubstring={p.muted}
                startFrame={startFrame + phraseAreaStart + i * perPhrase}
                duration={perPhrase}
              />
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
