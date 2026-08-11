import {Easing} from 'remotion';

export const VIDEO = {
  width: 1280,
  height: 720,
  fps: 25,
  durationInFrames: 912,
};

export const CENTER: [number, number] = [640, 380];

export const COLORS = {
  bg: '#03090f',
  orangeGlow: '#f5893f',
  blueGreyGlow: '#2c4256',
  accentOrange: '#ea7424',
  accentOrangeAlt: '#e8711e',
  white: '#ffffff',
  grey: '#9aa0a6',
  greyDim: '#5b6268',
  strokeFaint: 'rgba(255,255,255,0.35)',
  strokeFainter: 'rgba(255,255,255,0.16)',
};

export const FONTS = {
  wordmark: 'Poppins', // Stanley / Marie names
  body: 'Inter', // feature titles / descriptions / intro words
  narrative: 'Archivo Narrow', // corner narrative copy
};

export const EASE = {
  standard: Easing.bezier(0.22, 1, 0.36, 1), // fast-out, gentle settle
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  bounceOut: Easing.bezier(0.34, 1.56, 0.64, 1), // slight overshoot for pop-ins
};

// ---- Master timeline (frames @ 25fps) ----
export const TIMELINE = {
  OPERATIONS_START: 0,
  OPERATIONS_END: 35,
  PARTICLE_SINGLE_START: 35,
  PARTICLE_SINGLE_END: 72,
  AGENTIC_START: 67,
  AGENTIC_END: 105,
  CONVERGE_START: 120,
  CONVERGE_END: 190,
  MERGE_CIRCLE_START: 182,
  MERGE_CIRCLE_END: 192,
  RECTANGLE_START: 190,
  RECTANGLE_END: 297,
  RECTANGLE_TILT_START: 275, // last ~22f of rectangle phase
  STANLEY_POP_START: 292,
  STANLEY_START: 292,
  MARIE_START: 555,
  END: 912,
};
