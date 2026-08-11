import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {COLORS} from '../palette';

export const Background: React.FC = () => {
  const frame = useCurrentFrame();

  // Very slow drift on the glow blobs so the background feels alive but never distracting.
  const driftX = interpolate(frame, [0, 912], [0, 30], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const driftY = interpolate(frame, [0, 912], [0, -18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg, overflow: 'hidden'}}>
      {/* Orange glow, bottom-left */}
      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 900,
          left: -300 + driftX * 0.4,
          top: 380 + driftY * 0.4,
          background: `radial-gradient(circle, ${COLORS.orangeGlow} 0%, rgba(245,137,63,0.35) 35%, rgba(245,137,63,0) 70%)`,
          filter: 'blur(60px)',
          opacity: 0.85,
        }}
      />
      {/* Blue-grey glow layered above, slightly offset */}
      <div
        style={{
          position: 'absolute',
          width: 760,
          height: 760,
          left: -160 + driftX * 0.6,
          top: 40 + driftY * 0.6,
          background: `radial-gradient(circle, ${COLORS.blueGreyGlow} 0%, rgba(44,66,86,0.4) 40%, rgba(44,66,86,0) 72%)`,
          filter: 'blur(70px)',
          opacity: 0.75,
          mixBlendMode: 'screen',
        }}
      />
      {/* Vignette to keep edges dark and focus center-right composition */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 60% 45%, rgba(3,9,15,0) 40%, rgba(3,9,15,0.55) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
