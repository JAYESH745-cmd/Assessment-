import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {COLORS, FONTS, EASE, CENTER} from '../palette';
import {LOADED_FONTS} from '../fonts';
import {TypewriterText} from './TypewriterText';
import {TypewriterWords} from './TypewriterWords';
import {ConnectorNode, HUB_RADIUS} from './ConnectorNode';
import type {Persona} from '../data/personas';

interface PersonaSceneProps {
  personaA: Persona;
  personaB: Persona;
  /** frame the hub first pops in for personaA */
  startFrame: number;
  /** frame the scene swaps from personaA to personaB */
  switchFrame: number;
  /** last frame of the whole composition */
  endFrame: number;
}

const NODE_STAGGER_START = 70;
const NODE_STAGGER_GAP = 40;

const NodesForPersona: React.FC<{
  persona: Persona;
  hubCenter: [number, number];
  eventFrame: number;
  fadeOutAt?: number;
}> = ({persona, hubCenter, eventFrame, fadeOutAt}) => {
  const frame = useCurrentFrame();
  const fadeOpacity = fadeOutAt
    ? interpolate(frame, [fadeOutAt, fadeOutAt + 13], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  if (fadeOpacity <= 0) return null;

  return (
    <div style={{position: 'absolute', inset: 0, opacity: fadeOpacity}}>
      {persona.nodes.map((node, i) => (
        <ConnectorNode
          key={node.position}
          hubCenter={hubCenter}
          position={node.position}
          Icon={node.icon}
          title={node.title}
          titleMuted={node.titleMuted}
          description={node.description}
          startFrame={eventFrame + NODE_STAGGER_START + i * NODE_STAGGER_GAP}
        />
      ))}
    </div>
  );
};

export const PersonaScene: React.FC<PersonaSceneProps> = ({
  personaA,
  personaB,
  startFrame,
  switchFrame,
  endFrame,
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame) return null;

  const isSwitched = frame >= switchFrame;
  const activePersona = isSwitched ? personaB : personaA;
  const eventFrame = isSwitched ? switchFrame : startFrame;

  const hubCenter = CENTER;

  // Fill circle: single scale-in bounce at the very first pop, persists afterward.
  const fillLocal = frame - startFrame;
  const fillScale = interpolate(fillLocal, [0, 14], [0.15, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE.bounceOut,
  });
  const fillOpacity = interpolate(fillLocal, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Outer ring: draws in (arc sweep) at both the initial pop and again at the switch.
  const ringLocal = frame - eventFrame;
  const ringProgress = interpolate(ringLocal, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE.standard,
  });
  const ringRadius = HUB_RADIUS + 22;
  const ringCircumference = 2 * Math.PI * ringRadius;

  // Wordmark types in at eventFrame.
  const nameLocal = frame - eventFrame;
  const nameFadeOutOld = isSwitched
    ? interpolate(frame, [switchFrame - 4, switchFrame], [1, 0.15], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  const subtitleStart = eventFrame + activePersona.name.length * 1.6 + 4;
  const subtitleOpacity = interpolate(frame, [subtitleStart, subtitleStart + 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const narrativeStart = eventFrame + 8;

  return (
    <AbsoluteFill>
      {/* Hub outer ring */}
      <svg width="100%" height="100%" viewBox="0 0 1280 720" style={{position: 'absolute', inset: 0}}>
        <circle
          cx={hubCenter[0]}
          cy={hubCenter[1]}
          r={ringRadius}
          fill="none"
          stroke={COLORS.strokeFaint}
          strokeWidth={1}
          strokeDasharray={ringCircumference}
          strokeDashoffset={ringCircumference * (1 - ringProgress)}
          transform={`rotate(-90 ${hubCenter[0]} ${hubCenter[1]})`}
        />
      </svg>

      {/* Hub fill circle + text */}
      <div
        style={{
          position: 'absolute',
          left: hubCenter[0] - HUB_RADIUS,
          top: hubCenter[1] - HUB_RADIUS,
          width: HUB_RADIUS * 2,
          height: HUB_RADIUS * 2,
          borderRadius: '50%',
          background: COLORS.white,
          transform: `scale(${fillScale})`,
          opacity: fillOpacity,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            fontFamily: LOADED_FONTS.poppins ?? FONTS.wordmark,
            fontWeight: 500,
            fontSize: 52,
            color: COLORS.accentOrange,
            opacity: nameFadeOutOld,
          }}
        >
          <TypewriterText text={activePersona.name} startFrame={eventFrame} charStagger={1.6} />
        </div>
        <div
          style={{
            fontFamily: LOADED_FONTS.inter ?? FONTS.body,
            fontWeight: 400,
            fontSize: 15,
            color: '#4a5560',
            marginTop: 2,
            opacity: subtitleOpacity,
          }}
        >
          {activePersona.subtitle}
        </div>
      </div>

      {/* Corner narrative text */}
      <div style={{position: 'absolute', left: 96, top: 72}}>
        <TypewriterWords text={activePersona.narrative} startFrame={narrativeStart} wordStagger={6} />
      </div>

      {/* Outgoing nodes lag-fade during the switch */}
      {isSwitched && frame < switchFrame + 13 && (
        <NodesForPersona
          persona={personaA}
          hubCenter={hubCenter}
          eventFrame={startFrame}
          fadeOutAt={switchFrame}
        />
      )}

      {/* Active persona's nodes */}
      <NodesForPersona persona={activePersona} hubCenter={hubCenter} eventFrame={eventFrame} />
    </AbsoluteFill>
  );
};
