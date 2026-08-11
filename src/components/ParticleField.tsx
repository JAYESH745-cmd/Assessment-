import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {COLORS, EASE} from '../palette';

// ---- Single particle streak (frames 35-72) ----
interface SingleParticleProps {
  startFrame: number;
  endFrame: number;
}

export const SingleParticle: React.FC<SingleParticleProps> = ({startFrame, endFrame}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame || frame > endFrame) return null;

  const local = frame - startFrame;
  const duration = endFrame - startFrame;
  const t = interpolate(local, [0, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE.inOut,
  });

  // Gentle arc across the upper-center area.
  const x1 = 520,
    y1 = 90;
  const x2 = 760,
    y2 = 60;
  const cx = 640,
    cy = 30;
  const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2;
  const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;

  const opacity = interpolate(local, [0, 6, duration - 12, duration], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const trailLen = 10;
  const trailPoints: string[] = [];
  for (let i = 0; i <= trailLen; i++) {
    const tt = Math.max(0, t - (i / trailLen) * 0.14);
    const px = (1 - tt) * (1 - tt) * x1 + 2 * (1 - tt) * tt * cx + tt * tt * x2;
    const py = (1 - tt) * (1 - tt) * y1 + 2 * (1 - tt) * tt * cy + tt * tt * y2;
    trailPoints.push(`${px},${py}`);
  }

  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox="0 0 1280 720" style={{position: 'absolute', inset: 0}}>
        <polyline
          points={trailPoints.join(' ')}
          fill="none"
          stroke={COLORS.white}
          strokeWidth={1.2}
          strokeOpacity={opacity * 0.5}
        />
        <circle cx={x} cy={y} r={5} fill={COLORS.white} opacity={opacity} />
      </svg>
    </AbsoluteFill>
  );
};

// ---- Converging particles (frames 120-190) ----
interface ParticleDef {
  startX: number;
  startY: number;
  ctrlX: number;
  ctrlY: number;
  size: number;
  delay: number;
  dim?: boolean;
}

const PARTICLES: ParticleDef[] = [
  {startX: 150, startY: 150, ctrlX: 260, ctrlY: 40, size: 11, delay: 0},
  {startX: 1090, startY: 110, ctrlX: 950, ctrlY: 30, size: 7, delay: 6},
  {startX: 1150, startY: 420, ctrlX: 1020, ctrlY: 260, size: 6, delay: 14, dim: true},
  {startX: 200, startY: 520, ctrlX: 330, ctrlY: 400, size: 8, delay: 10, dim: true},
  {startX: 950, startY: 560, ctrlX: 820, ctrlY: 460, size: 9, delay: 4},
  {startX: 420, startY: 620, ctrlX: 480, ctrlY: 480, size: 6, delay: 18, dim: true},
];

const TARGET: [number, number] = [640, 380];

interface ConvergingParticlesProps {
  startFrame: number;
  endFrame: number;
}

export const ConvergingParticles: React.FC<ConvergingParticlesProps> = ({startFrame, endFrame}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame - 10 || frame > endFrame) return null;

  const duration = endFrame - startFrame;

  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox="0 0 1280 720" style={{position: 'absolute', inset: 0}}>
        {PARTICLES.map((p, i) => {
          const pStart = startFrame + p.delay;
          const pDuration = duration - p.delay;
          const local = frame - pStart;
          const t = interpolate(local, [0, pDuration], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: EASE.standard,
          });

          const bezier = (tt: number) => {
            const x =
              (1 - tt) * (1 - tt) * p.startX + 2 * (1 - tt) * tt * p.ctrlX + tt * tt * TARGET[0];
            const y =
              (1 - tt) * (1 - tt) * p.startY + 2 * (1 - tt) * tt * p.ctrlY + tt * tt * TARGET[1];
            return [x, y];
          };

          const [x, y] = bezier(t);
          const opacity = interpolate(local, [0, 8, pDuration - 4, pDuration], [0, 1, 1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          // Trail: sample points behind current position along the same curve.
          const trailSteps = 14;
          const trail: string[] = [];
          for (let s = 0; s <= trailSteps; s++) {
            const tt = Math.max(0, t - (s / trailSteps) * 0.5);
            const [tx, ty] = bezier(tt);
            trail.push(`${tx},${ty}`);
          }

          return (
            <React.Fragment key={i}>
              <polyline
                points={trail.join(' ')}
                fill="none"
                stroke={COLORS.white}
                strokeWidth={1}
                strokeOpacity={opacity * (p.dim ? 0.25 : 0.4)}
              />
              <circle
                cx={x}
                cy={y}
                r={p.size}
                fill={p.dim ? COLORS.grey : COLORS.white}
                opacity={opacity}
              />
            </React.Fragment>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

// ---- Merged circle solidifying at center (frames 182-192, holds into rectangle phase) ----
interface MergedCircleProps {
  startFrame: number;
  visibleUntil: number;
}

export const MergedCircle: React.FC<MergedCircleProps> = ({startFrame, visibleUntil}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame || frame > visibleUntil) return null;

  const local = frame - startFrame;
  const scale = interpolate(local, [0, 10], [0.2, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE.bounceOut,
  });
  const opacity = interpolate(local, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div
        style={{
          position: 'absolute',
          left: TARGET[0] - 8,
          top: TARGET[1] - 8,
          width: 16,
          height: 16,
          borderRadius: '50%',
          background: COLORS.white,
          transform: `scale(${scale})`,
          opacity,
        }}
      />
    </AbsoluteFill>
  );
};
