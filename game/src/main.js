// The loop and the input: press on a tile and drag across its neighbours;
// release to commit. R restarts, Enter starts a run from the how-to card.
// Screenshot presets build a fixed frame for the maker's captures.

import { VIEW } from './config.js';
import { createGame, startGame, traceTo, submitTrace, clearTrace } from './game.js';
import { tileAt } from './grid.js';
import { render } from './render.js';

const canvas = document.getElementById('view');
const ctx = canvas.getContext('2d', { alpha: false });

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const game = createGame(20261205);

const DEMO = 'MOONSET RIDGESA SHELLST CORALSE WAVESUN TIDEBOW GULLSKY'.replace(/ /g, '').split('');

function preset(name) {
  if (name === 'how') {
    game.state = 'menu';
    return;
  }
  game.tiles = [...DEMO];
  game.found = [
    { word: 'TIDAL', length: 5, push: 2 },
    { word: 'CORAL', length: 5, push: 2 },
    { word: 'DRIFT', length: 5, push: 2 },
    { word: 'WAVE', length: 4, push: 1 },
  ];
  if (name === 'play') {
    game.state = 'play';
    game.tide = 2;
    game.wave = 4;
    game.score = 1640;
    game.longest = 'TIDAL';
    game.path = [14, 15, 16, 17, 18];
    game.message = 'TIDAL · −2 ROWS · +300';
    game.messageTone = 'good';
    game.elapsed = 6;
    game.messageAt = 5.7;
  } else if (name === 'over') {
    game.state = 'won';
    game.tide = 5;
    game.wave = 10;
    game.score = 3420;
    game.longest = 'ISLAND';
    game.found = [
      { word: 'ISLAND', length: 6, push: 3 },
      { word: 'SHELLS', length: 6, push: 3 },
      { word: 'TIDAL', length: 5, push: 2 },
      { word: 'CORAL', length: 5, push: 2 },
      { word: 'WAVE', length: 4, push: 1 },
    ];
  }
}

preset(shot);

let pointerDown = false;
let lastTile = -1;
let time = shot ? 2.4 : 0;

function toTile(event) {
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * VIEW.w;
  const y = ((event.clientY - rect.top) / rect.height) * VIEW.h;
  return tileAt(x, y);
}

canvas.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  if (game.state === 'menu') {
    startGame(game);
    return;
  }
  if (game.state !== 'play') return;
  const index = toTile(event);
  if (index < 0) return;
  pointerDown = true;
  lastTile = index;
  traceTo(game, index);
  try {
    canvas.setPointerCapture(event.pointerId);
  } catch {
    // a synthetic pointer (or one the browser already released) has no capture
  }
});

canvas.addEventListener('pointermove', (event) => {
  if (!pointerDown || game.state !== 'play') return;
  const index = toTile(event);
  if (index < 0 || index === lastTile) return;
  if (traceTo(game, index)) lastTile = index;
});

canvas.addEventListener('pointerup', (event) => {
  if (!pointerDown) return;
  pointerDown = false;
  if (game.state !== 'play') return;
  if (game.path.length >= 3) submitTrace(game);
  lastTile = -1;
  try {
    canvas.releasePointerCapture(event.pointerId);
  } catch {
    // the pointer was already released by the browser
  }
});

canvas.addEventListener('pointercancel', () => {
  pointerDown = false;
  lastTile = -1;
});

addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    if (game.state === 'menu') startGame(game);
    else if (game.state === 'play') submitTrace(game);
    else if (game.state === 'won' || game.state === 'over') startGame(game);
    event.preventDefault();
  }
  if (event.key === 'r' || event.key === 'R') startGame(game);
  if (event.key === 'Escape') clearTrace(game);
});

let previous = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - previous) / 1000);
  previous = now;
  if (!shot) {
    time += dt;
    if (game.state === 'play') game.elapsed += dt;
  }
  render(ctx, game, time);
  requestAnimationFrame(frame);
}

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => requestAnimationFrame(frame));
} else {
  requestAnimationFrame(frame);
}

window.__tideline = { game, startGame, submitTrace };
