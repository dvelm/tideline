// Tideline's rules. The sea floods the bottom rows; a traced word pushes it
// back by one row for every letter past the third, and every wave it climbs
// again. Ten waves hold the line; the seventh flooded row ends it.

import { BOARD, RULES } from './config.js';
import { createGrid, isAdjacent, isFlooded, pathWord } from './grid.js';
import { isWord } from './words.js';

export function createGame(seed = 20261205) {
  const game = {
    seed,
    tiles: createGrid(seed),
    path: [],
    tide: 0,
    wave: 1,
    score: 0,
    longest: '',
    found: [],
    state: 'menu',
    message: null,
    messageAt: 0,
    lastPush: 0,
    shake: 0,
    rise: 0,
    traceStreak: 0,
    elapsed: 0,
  };
  return game;
}

export function startGame(game) {
  game.tiles = createGrid(game.seed);
  game.path = [];
  game.tide = 0;
  game.wave = 1;
  game.score = 0;
  game.longest = '';
  game.found = [];
  game.state = 'play';
  game.message = null;
  game.lastPush = 0;
  game.shake = 0;
  game.rise = 0;
  game.traceStreak = 0;
  game.elapsed = 0;
}

export function say(game, text, tone = 'note') {
  game.message = text;
  game.messageAt = game.elapsed;
  game.messageTone = tone;
}

function isUsable(game, index) {
  return index >= 0 && !isFlooded(game.tide, index) && !game.path.includes(index);
}

// A drag starts on a dry tile; each new tile must touch the one before it, and
// sliding back onto the previous tile takes the last letter off again.
export function traceTo(game, index) {
  if (game.state !== 'play') return false;
  if (game.path.length === 0) {
    if (index < 0 || isFlooded(game.tide, index)) return false;
    game.path = [index];
    return true;
  }
  const last = game.path[game.path.length - 1];
  if (index === last) return false;
  if (game.path.length > 1 && index === game.path[game.path.length - 2]) {
    game.path.pop();
    return true;
  }
  if (!isUsable(game, index) || !isAdjacent(last, index)) return false;
  game.path.push(index);
  return true;
}

export function clearTrace(game) {
  game.path = [];
}

export function submitTrace(game) {
  if (game.state !== 'play') return null;
  if (game.path.length < RULES.minWord) {
    say(game, 'A WORD NEEDS AT LEAST THREE LETTERS', 'bad');
    game.shake = 1;
    game.path = [];
    return null;
  }
  const word = pathWord(game.tiles, game.path).toLowerCase();
  if (!isWord(word)) {
    say(game, `“${word.toUpperCase()}” IS NOT IN THE TIDE BOOK`, 'bad');
    game.shake = 1;
    game.path = [];
    return null;
  }
  return applyWord(game, word.toUpperCase());
}

function applyWord(game, word) {
  const push = Math.max(0, word.length - RULES.minWord);
  game.tide = Math.max(0, game.tide - push);
  game.score += word.length * word.length * 10 + push * 25;
  if (word.length > game.longest.length) game.longest = word;
  game.found.unshift({ word, length: word.length, push });
  if (game.found.length > 8) game.found.length = 8;
  game.lastPush = push;
  game.path = [];
  game.traceStreak += 1;

  const held = push > 0
    ? `−${push} ROW${push === 1 ? '' : 'S'} · +${word.length * word.length * 10 + push * 25}`
    : `HELD · +${word.length * word.length * 10}`;
  say(game, `${word} · ${held}`, 'good');

  if (game.wave >= RULES.waves) {
    game.state = 'won';
    game.score += 500;
    return { word, push, won: true };
  }

  game.wave += 1;
  const rise = RULES.baseRise + Math.floor((game.wave - 1) / RULES.riseEvery);
  game.rise = rise;
  game.tide = Math.min(BOARD.rows, game.tide + rise);

  if (game.tide >= BOARD.rows) {
    game.state = 'over';
    return { word, push, lost: true };
  }
  return { word, push };
}

export function bestWords(game) {
  return [...game.found].sort((a, b) => b.length - a.length).slice(0, 5);
}
