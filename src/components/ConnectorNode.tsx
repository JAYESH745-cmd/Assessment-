import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {COLORS, FONTS, EASE} from '../palette';
import {LOADED_FONTS} from '../fonts';

export const HUB_RADIUS = 165;
export const SAT_RADIUS = 36;

export type NodePosition = 'top-right' | 'bottom-right' | 'left';

const OFFSETS: Record<NodePosition, [number, number]> = {
  'top-right': [300, -170],
  'bottom-right': [300, 170],
  left: [-340, 0],
};

interface ConnectorNodeProps {
  hubCenter: [number, number];
  position: NodePosition;
  Icon: React.FC;
  title: string;
  titleMuted: string;
  description: string;
  startFrame: number;
}

export const ConnectorNode: React.FC<ConnectorNodeProps> = ({
  hubCenter,
  position,
  Icon,
  title,
  titleMuted,
  description,
  startFrame,
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  if (local < 0) return null;

  const [dx, dy] = OFFSETS[position];
  const satCenter: [number, number] = [hubCenter[0] + dx, hubCenter[1] + dy];

  // Line draws from hub edge to satellite edge over 14 frames.
  const angle = Math.atan2(dy, dx);
  const hubEdge: [number, number] = [
    hubCenter[0] + Math.cos(angle) * HUB_RADIUS,
    hubCenter[1] + Math.sin(angle) * HUB_RADIUS,
  ];
  const satEdge: [number, number] = [
    satCenter[0] - Math.cos(angle) * SAT_RADIUS,
    satCenter[1] - Math.sin(angle) * SAT_RADIUS,
  ];

  const lineProgress = interpolate(local, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE.standard,
  });
  const lineEndX = hubEdge[0] + (satEdge[0] - hubEdge[0]) * lineProgress;
  const lineEndY = hubEdge[1] + (satEdge[1] - hubEdge[1]) * lineProgress;

  // Satellite icon circle pops in with slight overshoot, starting once the line is mostly drawn.
  const satLocal = local - 10;
  const satScale = interpolate(satLocal, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE.bounceOut,
  });
  const satOpacity = interpolate(satLocal, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Title + description fade/slide in shortly after the satellite pops.
  const textLocal = local - 20;
  const textOpacity = interpolate(textLocal, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textX = interpolate(textLocal, [0, 10], [position === 'left' ? 10 : -10, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE.standard,
  });

  const isLeft = position === 'left';

  return (
    <>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1280 720"
        style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}
      >
        <line
          x1={hubEdge[0]}
          y1={hubEdge[1]}
          x2={lineEndX}
          y2={lineEndY}
          stroke={COLORS.strokeFaint}
          strokeWidth={1.2}
        />
      </svg>

      {/* Satellite icon badge */}
      <div
        style={{
          position: 'absolute',
          left: satCenter[0] - SAT_RADIUS,
          top: satCenter[1] - SAT_RADIUS,
          width: SAT_RADIUS * 2,
          height: SAT_RADIUS * 2,
          borderRadius: '50%',
          background: COLORS.white,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${satScale})`,
          opacity: satOpacity,
        }}
      >
        <Icon />
      </div>

      {/* Title + description */}
      <div
        style={{
          position: 'absolute',
          top: satCenter[1] - 26,
          ...(isLeft
            ? {right: 1280 - (satCenter[0] - SAT_RADIUS) + 16, textAlign: 'right' as const}
            : {left: satCenter[0] + SAT_RADIUS + 16, textAlign: 'left' as const}),
          width: 260,
          opacity: textOpacity,
          transform: `translateX(${textX}px)`,
        }}
      >
        <div
          style={{
            fontFamily: LOADED_FONTS.inter ?? FONTS.body,
            fontWeight: 700,
            fontSize: 18,
            color: COLORS.white,
            lineHeight: 1.25,
          }}
        >
          {title} <span style={{color: COLORS.grey, fontWeight: 500}}>{titleMuted}</span>
        </div>
        <div
          style={{
            fontFamily: LOADED_FONTS.inter ?? FONTS.body,
            fontWeight: 400,
            fontSize: 13.5,
            color: COLORS.grey,
            marginTop: 4,
            lineHeight: 1.35,
          }}
        >
          {description}
        </div>
      </div>
    </>
  );
};
