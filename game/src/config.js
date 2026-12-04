// Tideline — palette, board geometry and the rules' numbers in one place.

export const VIEW = { w: 1280, h: 720 };

export const BOARD = {
  cols: 7,
  rows: 7,
  cell: 68,
  gap: 7,
  x: 90,
  y: 118,
};

export const RULES = {
  waves: 10,
  minWord: 3,
  // a word's length pushes the sea back: 3 letters nothing, each letter past
  // the third one row. Every wave the sea climbs one row, plus one more every
  // fourth wave, so the last waves ask for longer words.
  baseRise: 1,
  riseEvery: 4,
  startTide: 0,
};

export const TUNING = {
  tileRound: 10,
  traceGlow: 16,
};

export const PALETTE = {
  night: '#050d17',
  deep: '#071c2c',
  sea: '#0d3550',
  seaLight: '#17557a',
  foam: '#a8ecff',
  foamDim: 'rgba(168, 236, 255, 0.35)',
  sand: '#f0dfbc',
  sandDark: '#dcc79e',
  sandEdge: '#b49a6d',
  ink: '#1d2a30',
  inkSoft: '#4c5a5c',
  paper: '#f7edda',
  paperShade: '#eadcc0',
  gold: '#f6c96a',
  coral: '#f2795f',
  mint: '#7fe3bd',
  dim: '#8aa7b4',
  line: 'rgba(168, 236, 255, 0.22)',
  water: 'rgba(24, 96, 133, 0.55)',
};
