// The board: a seeded grid of letters, the eight-way neighbourhood a trace may
// follow, and the row arithmetic that decides which tiles the sea has taken.

import { BOARD } from './config.js';

// A weighted bag: vowels are common enough that a board is rarely unplayable,
// and the rare letters come up seldom.
const BAG =
  'EEEEEEEEEEEEAAAAAAAAAIIIIIIIIIOOOOOOOOUUUU' +
  'RRRRRRSSSSSSTTTTTTNNNNNNLLLLDDDDCCCCMMMPPPBBGGGHHHFFFKKWWVVYYJXQZ';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

export function createGrid(seed) {
  const rand = mulberry32(seed);
  const tiles = [];
  for (let row = 0; row < BOARD.rows; row++) {
    const rowTiles = [];
    for (let col = 0; col < BOARD.cols; col++) {
      rowTiles.push(BAG[Math.floor(rand() * BAG.length)]);
    }
    // every row gets a vowel, so a trace is never stuck on consonants alone
    if (!rowTiles.some((l) => VOWELS.has(l))) {
      rowTiles[Math.floor(rand() * BOARD.cols)] = 'AEIOU'[Math.floor(rand() * 5)];
    }
    tiles.push(...rowTiles);
  }
  return tiles;
}

export function tileAt(x, y) {
  const { x: ox, y: oy, cell, gap } = BOARD;
  const step = cell + gap;
  const col = Math.floor((x - ox) / step);
  const row = Math.floor((y - oy) / step);
  if (col < 0 || col >= BOARD.cols || row < 0 || row >= BOARD.rows) return -1;
  const localX = (x - ox) - col * step;
  const localY = (y - oy) - row * step;
  if (localX > cell || localY > cell) return -1;
  return row * BOARD.cols + col;
}

export function tileCenter(index) {
  const { x, y, cell, gap } = BOARD;
  const step = cell + gap;
  return {
    x: x + (index % BOARD.cols) * step + cell / 2,
    y: y + Math.floor(index / BOARD.cols) * step + cell / 2,
  };
}

export function neighbors(index) {
  const row = Math.floor(index / BOARD.cols);
  const col = index % BOARD.cols;
  const out = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const r = row + dr;
      const c = col + dc;
      if (r >= 0 && r < BOARD.rows && c >= 0 && c < BOARD.cols) {
        out.push(r * BOARD.cols + c);
      }
    }
  }
  return out;
}

export function isAdjacent(a, b) {
  return neighbors(a).includes(b);
}

export function isFlooded(tide, index) {
  const row = Math.floor(index / BOARD.cols);
  const floodedRows = Math.floor(tide);
  return row >= BOARD.rows - floodedRows;
}

export function pathWord(tiles, path) {
  return path.map((i) => tiles[i]).join('');
}
