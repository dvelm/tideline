// Everything the player sees: the night sea, the sandbar of letter tiles, the
// rising water, the gold trace, the readout panel, and the how-to and end
// cards. No text is drawn from data the rules did not set.

import { VIEW, BOARD, PALETTE, RULES } from './config.js';
import { tileCenter, isFlooded } from './grid.js';
import { bestWords } from './game.js';
import { WORD_COUNT } from './words.js';

const SERIF = 'Georgia, "Times New Roman", serif';
const MONO = '"Consolas", "SFMono-Regular", ui-monospace, monospace';
const SANS = '"Segoe UI", system-ui, -apple-system, sans-serif';

const TAU = Math.PI * 2;
const step = BOARD.cell + BOARD.gap;
const boardW = BOARD.cols * step - BOARD.gap;
const boardH = BOARD.rows * step - BOARD.gap;
const boardX = BOARD.x;
const boardY = BOARD.y;
const boardBottom = boardY + boardH;

const STARS = (() => {
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  return Array.from({ length: 70 }, () => ({ x: rand() * VIEW.w, y: rand() * 220, r: 0.4 + rand() * 1.1, a: 0.15 + rand() * 0.5 }));
})();

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawSky(ctx, time) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW.h);
  g.addColorStop(0, PALETTE.night);
  g.addColorStop(0.32, '#08202f');
  g.addColorStop(0.58, PALETTE.sea);
  g.addColorStop(1, '#04121d');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);

  ctx.fillStyle = '#fff7d6';
  for (const s of STARS) {
    ctx.globalAlpha = s.a * (0.7 + 0.3 * Math.sin(time * 0.8 + s.x));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const moon = ctx.createRadialGradient(1090, 92, 4, 1090, 92, 120);
  moon.addColorStop(0, 'rgba(255, 246, 214, 0.5)');
  moon.addColorStop(0.25, 'rgba(255, 240, 195, 0.12)');
  moon.addColorStop(1, 'rgba(255, 240, 195, 0)');
  ctx.fillStyle = moon;
  ctx.fillRect(960, -20, 280, 280);
}

function drawSea(ctx, time) {
  for (let i = 0; i < 12; i++) {
    const y = 300 + i * 36;
    ctx.strokeStyle = `rgba(120, 200, 230, ${0.03 + i * 0.004})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= VIEW.w; x += 24) {
      const wy = y + Math.sin(x * 0.006 + time * 0.5 + i) * 4;
      if (x === 0) ctx.moveTo(x, wy);
      else ctx.lineTo(x, wy);
    }
    ctx.stroke();
  }
}

function drawBoardShadow(ctx) {
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 14;
  ctx.fillStyle = 'rgba(6, 18, 26, 0.9)';
  roundRect(ctx, boardX - 12, boardY - 12, boardW + 24, boardH + 24, 20);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(240, 223, 188, 0.18)';
  ctx.lineWidth = 1;
  roundRect(ctx, boardX - 12, boardY - 12, boardW + 24, boardH + 24, 20);
  ctx.stroke();
}

function drawTiles(ctx, game) {
  for (let i = 0; i < game.tiles.length; i++) {
    const { x, y } = tileCenter(i);
    const w = BOARD.cell;
    const h = BOARD.cell;
    const left = x - w / 2;
    const top = y - h / 2;
    const flooded = isFlooded(game.tide, i);
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 5;
    const grad = ctx.createLinearGradient(left, top, left, top + h);
    if (flooded) {
      grad.addColorStop(0, '#5d7f8b');
      grad.addColorStop(1, '#3f616f');
    } else {
      grad.addColorStop(0, PALETTE.paper);
      grad.addColorStop(1, PALETTE.sand);
    }
    ctx.fillStyle = grad;
    roundRect(ctx, left, top, w, h, 9);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = flooded ? 'rgba(10, 40, 55, 0.6)' : PALETTE.sandEdge;
    ctx.lineWidth = 1;
    roundRect(ctx, left, top, w, h, 9);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 30px ${SERIF}`;
    ctx.fillStyle = flooded ? 'rgba(10, 30, 40, 0.55)' : PALETTE.ink;
    ctx.fillText(game.tiles[i], x, y + 2);
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
  }
}

function drawTrace(ctx, game, time) {
  if (game.path.length === 0) return;
  const pts = game.path.map((i) => tileCenter(i));
  ctx.save();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 4;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(246, 201, 106, 0.8)';
  ctx.shadowBlur = 18;
  ctx.beginPath();
  pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();
  ctx.restore();

  for (const p of pts) {
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 3;
    roundRect(ctx, p.x - BOARD.cell / 2 + 1, p.y - BOARD.cell / 2 + 1, BOARD.cell - 2, BOARD.cell - 2, 9);
    ctx.stroke();
    ctx.fillStyle = 'rgba(246, 201, 106, 0.14)';
    roundRect(ctx, p.x - BOARD.cell / 2 + 1, p.y - BOARD.cell / 2 + 1, BOARD.cell - 2, BOARD.cell - 2, 9);
    ctx.fill();
  }

  const head = pts[pts.length - 1];
  const pulse = 4 + Math.sin(time * 5) * 2;
  ctx.strokeStyle = 'rgba(246, 201, 106, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(head.x, head.y, 30 + pulse, 0, TAU);
  ctx.stroke();
}

function drawWater(ctx, game, time) {
  const waterY = boardBottom - game.tide * step;
  if (waterY >= boardBottom) return;
  ctx.save();
  roundRect(ctx, boardX - 12, boardY - 12, boardW + 24, boardH + 24, 20);
  ctx.clip();

  const g = ctx.createLinearGradient(0, waterY, 0, boardBottom);
  g.addColorStop(0, 'rgba(58, 155, 190, 0.42)');
  g.addColorStop(1, 'rgba(5, 30, 48, 0.82)');
  ctx.fillStyle = g;
  ctx.fillRect(boardX - 12, waterY, boardW + 24, boardBottom - waterY + 20);

  // foam line
  for (let pass = 0; pass < 3; pass++) {
    ctx.strokeStyle = pass === 0 ? 'rgba(200, 245, 255, 0.75)' : `rgba(168, 236, 255, ${0.3 - pass * 0.08})`;
    ctx.lineWidth = pass === 0 ? 2.5 : 1.2;
    ctx.beginPath();
    for (let x = boardX - 12; x <= boardX + boardW + 12; x += 10) {
      const wy = waterY + Math.sin(x * 0.045 + time * 1.6 + pass * 1.7) * (4 + pass * 2) + pass * 8;
      if (x === boardX - 12) ctx.moveTo(x, wy);
      else ctx.lineTo(x, wy);
    }
    ctx.stroke();
  }

  // glints on the flooded squares
  ctx.fillStyle = 'rgba(190, 240, 255, 0.16)';
  for (let i = 0; i < 16; i++) {
    const gx = boardX + ((i * 97 + Math.sin(time * 0.6 + i) * 20) % boardW);
    const gy = waterY + 18 + ((i * 43) % Math.max(1, boardBottom - waterY - 24));
    ctx.fillRect(gx, gy, 12, 1.5);
  }
  ctx.restore();
}

function drawTitle(ctx) {
  ctx.textAlign = 'left';
  ctx.font = `700 30px ${SERIF}`;
  ctx.fillStyle = PALETTE.paper;
  ctx.fillText('TIDELINE', boardX, 58);
  ctx.font = `600 9px ${MONO}`;
  ctx.fillStyle = PALETTE.foam;
  ctx.fillText('SECTOR SEVEN · A SANDBAR OF LETTERS', boardX, 76);
}

function drawPanel(ctx, game) {
  const px = 646;
  const py = 100;
  const pw = 556;
  const ph = 512;
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = 'rgba(8, 26, 38, 0.86)';
  roundRect(ctx, px, py, pw, ph, 14);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = PALETTE.line;
  ctx.lineWidth = 1;
  roundRect(ctx, px, py, pw, ph, 14);
  ctx.stroke();

  // wave counter
  ctx.font = `600 9px ${MONO}`;
  ctx.fillStyle = PALETTE.dim;
  ctx.fillText('WAVE', px + 26, py + 34);
  ctx.font = `700 34px ${SERIF}`;
  ctx.fillStyle = PALETTE.paper;
  ctx.fillText(`${Math.min(game.wave, RULES.waves)}`, px + 26, py + 68);
  ctx.font = `600 14px ${MONO}`;
  ctx.fillStyle = PALETTE.dim;
  ctx.fillText(`/ ${RULES.waves}`, px + 74, py + 68);

  // wave pips
  for (let i = 0; i < RULES.waves; i++) {
    const done = i < game.wave - 1;
    ctx.fillStyle = done ? PALETTE.mint : 'rgba(168, 236, 255, 0.16)';
    ctx.beginPath();
    ctx.arc(px + 150 + i * 24, py + 58, 5, 0, TAU);
    ctx.fill();
  }

  // tide readout
  const tideRows = Math.floor(game.tide);
  ctx.font = `600 9px ${MONO}`;
  ctx.fillStyle = PALETTE.dim;
  ctx.fillText('SEA LEVEL', px + 26, py + 104);
  ctx.font = `700 22px ${SERIF}`;
  ctx.fillStyle = tideRows >= 4 ? PALETTE.coral : PALETTE.foam;
  ctx.fillText(`${tideRows} ${tideRows === 1 ? 'row' : 'rows'} flooded`, px + 26, py + 130);

  // score and longest
  ctx.font = `600 9px ${MONO}`;
  ctx.fillStyle = PALETTE.dim;
  ctx.fillText('SCORE', px + 26, py + 168);
  ctx.font = `700 30px ${MONO}`;
  ctx.fillStyle = PALETTE.gold;
  ctx.fillText(game.score.toLocaleString('en-US'), px + 26, py + 200);

  ctx.font = `600 9px ${MONO}`;
  ctx.fillStyle = PALETTE.dim;
  ctx.fillText('LONGEST WORD', px + 300, py + 168);
  ctx.font = `700 22px ${SERIF}`;
  ctx.fillStyle = PALETTE.paper;
  ctx.fillText(game.longest || '—', px + 300, py + 196);

  // rules
  ctx.strokeStyle = PALETTE.line;
  ctx.beginPath();
  ctx.moveTo(px + 26, py + 224);
  ctx.lineTo(px + pw - 26, py + 224);
  ctx.stroke();

  ctx.font = `600 9px ${MONO}`;
  ctx.fillStyle = PALETTE.foam;
  ctx.fillText('HOW TO HOLD THE LINE', px + 26, py + 250);
  const lines = [
    'Drag across touching tiles to spell a word, then let go.',
    'Three letters hold nothing. Four hold the line; every',
    'letter past the third pushes the sea back one row.',
    `Every wave the sea climbs. Flood the top row and it is over.`,
  ];
  ctx.font = `13px ${SANS}`;
  ctx.fillStyle = 'rgba(247, 237, 218, 0.86)';
  lines.forEach((line, i) => ctx.fillText(line, px + 26, py + 276 + i * 22));

  ctx.font = `600 9px ${MONO}`;
  ctx.fillStyle = PALETTE.dim;
  ctx.fillText(`THE TIDE BOOK HOLDS ${WORD_COUNT.toLocaleString('en-US')} WORDS · DRAG TO TRACE · R RESTARTS`, px + 26, py + 386);

  // words found
  ctx.font = `600 9px ${MONO}`;
  ctx.fillStyle = PALETTE.foam;
  ctx.fillText('WORDS THAT HELD', px + 26, py + 418);
  const words = bestWords(game);
  if (words.length === 0) {
    ctx.font = `italic 12px ${SANS}`;
    ctx.fillStyle = PALETTE.dim;
    ctx.fillText('Nothing traced yet. The sea is patient.', px + 26, py + 444);
  }
  words.forEach((w, i) => {
    const wx = px + 26 + (i % 3) * 172;
    const wy = py + 446 + Math.floor(i / 3) * 32;
    ctx.fillStyle = 'rgba(246, 201, 106, 0.12)';
    roundRect(ctx, wx, wy - 16, 158, 26, 6);
    ctx.fill();
    ctx.font = `700 13px ${MONO}`;
    ctx.fillStyle = PALETTE.gold;
    ctx.fillText(w.word, wx + 10, wy + 2);
    ctx.font = `10px ${MONO}`;
    ctx.fillStyle = PALETTE.dim;
    ctx.textAlign = 'right';
    ctx.fillText(w.push > 0 ? `−${w.push}` : 'hold', wx + 148, wy + 2);
    ctx.textAlign = 'left';
  });
}

function drawRibbon(ctx, game) {
  const x = boardX - 12;
  const y = boardBottom + 24;
  const w = boardW + 24;
  const h = 46;
  ctx.fillStyle = 'rgba(6, 20, 30, 0.88)';
  roundRect(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.strokeStyle = 'rgba(168, 236, 255, 0.2)';
  ctx.stroke();

  const traced = game.path.map((i) => game.tiles[i]).join('');
  ctx.textAlign = 'left';
  if (traced) {
    ctx.font = `700 16px ${MONO}`;
    ctx.fillStyle = PALETTE.gold;
    ctx.fillText(traced, x + 18, y + 29);
    ctx.font = `11px ${SANS}`;
    ctx.fillStyle = PALETTE.dim;
    ctx.fillText(`${game.path.length} letters · let go to commit`, x + 180, y + 29);
  } else if (game.message) {
    const tone = game.messageTone === 'bad' ? PALETTE.coral : PALETTE.mint;
    const age = game.elapsed - game.messageAt;
    ctx.globalAlpha = age > 4 ? Math.max(0.25, 1 - (age - 4) / 2) : 1;
    ctx.font = `700 13px ${MONO}`;
    ctx.fillStyle = tone;
    ctx.fillText(game.message, x + 18, y + 29);
    ctx.globalAlpha = 1;
  } else {
    ctx.font = `italic 13px ${SANS}`;
    ctx.fillStyle = PALETTE.dim;
    ctx.fillText('Trace a word across the sand.', x + 18, y + 29);
  }
}

function drawCard(ctx, x, y, w, h) {
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 18;
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#0c2638');
  g.addColorStop(1, '#071724');
  ctx.fillStyle = g;
  roundRect(ctx, x, y, w, h, 18);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(168, 236, 255, 0.35)';
  ctx.lineWidth = 1;
  roundRect(ctx, x, y, w, h, 18);
  ctx.stroke();
}

function drawMenu(ctx, game, time) {
  ctx.fillStyle = 'rgba(3, 10, 16, 0.6)';
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  drawCard(ctx, 150, 96, 980, 530);

  ctx.textAlign = 'center';
  ctx.font = `700 76px ${SERIF}`;
  ctx.fillStyle = PALETTE.paper;
  ctx.fillText('TIDELINE', VIEW.w / 2, 202);
  ctx.font = `italic 20px ${SERIF}`;
  ctx.fillStyle = PALETTE.foam;
  ctx.fillText('The sea is rising. Words are the wall.', VIEW.w / 2, 240);

  const cards = [
    ['DRAG', 'Press on a tile and drag across touching tiles to spell a word, then let go to commit it.'],
    ['HOLD', 'Three letters do nothing. Four hold the line. Every letter past the third pushes the sea back one row.'],
    ['SURVIVE', 'Ten waves, and the water climbs a little higher each time. If it floods the top row, the shore is lost.'],
  ];
  cards.forEach(([head, body], i) => {
    const y = 322 + i * 62;
    ctx.fillStyle = 'rgba(246, 201, 106, 0.14)';
    ctx.beginPath();
    ctx.arc(222, y - 6, 17, 0, TAU);
    ctx.fill();
    ctx.font = `700 15px ${MONO}`;
    ctx.fillStyle = PALETTE.gold;
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), 222, y);
    ctx.textAlign = 'left';
    ctx.font = `700 13px ${MONO}`;
    ctx.fillStyle = PALETTE.paper;
    ctx.fillText(head, 256, y);
    ctx.font = `14px ${SANS}`;
    ctx.fillStyle = 'rgba(247, 237, 218, 0.82)';
    ctx.fillText(body, 340, y);
  });

  ctx.textAlign = 'center';
  ctx.font = `13px ${MONO}`;
  ctx.fillStyle = PALETTE.dim;
  ctx.fillText('MOUSE: PRESS AND DRAG ACROSS TILES · RELEASE TO COMMIT · R RESTARTS', VIEW.w / 2, 552);
  const pulse = 0.65 + 0.35 * Math.sin(time * 3);
  ctx.globalAlpha = pulse;
  ctx.font = `700 18px ${MONO}`;
  ctx.fillStyle = PALETTE.mint;
  ctx.fillText('CLICK OR PRESS ENTER TO BEGIN', VIEW.w / 2, 592);
  ctx.globalAlpha = 1;
}

function drawOver(ctx, game) {
  const won = game.state === 'won';
  ctx.fillStyle = 'rgba(3, 10, 16, 0.66)';
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  drawCard(ctx, 250, 120, 780, 470);

  ctx.textAlign = 'center';
  ctx.font = `700 44px ${SERIF}`;
  ctx.fillStyle = won ? PALETTE.mint : PALETTE.coral;
  ctx.fillText(won ? 'THE LINE HELD' : 'THE SEA TOOK THE SANDBAR', VIEW.w / 2, 196);
  ctx.font = `italic 16px ${SERIF}`;
  ctx.fillStyle = PALETTE.paper;
  ctx.fillText(won ? 'Ten waves, and the sand is still yours.' : 'The water reached the top row.', VIEW.w / 2, 226);

  const stats = [
    ['SCORE', game.score.toLocaleString('en-US')],
    ['WAVES', `${Math.min(game.wave, RULES.waves)} / ${RULES.waves}`],
    ['LONGEST', game.longest || '—'],
    ['WORDS', `${game.found.length}`],
  ];
  stats.forEach(([label, value], i) => {
    const x = 340 + i * 200;
    ctx.font = `600 9px ${MONO}`;
    ctx.fillStyle = PALETTE.dim;
    ctx.fillText(label, x, 300);
    ctx.font = `700 28px ${SERIF}`;
    ctx.fillStyle = PALETTE.gold;
    ctx.fillText(value, x, 336);
  });

  const words = game.found.slice(0, 5).map((w) => w.word).join('   ');
  ctx.font = `600 13px ${MONO}`;
  ctx.fillStyle = PALETTE.foam;
  ctx.fillText(words || 'no words held', VIEW.w / 2, 392);

  ctx.font = `700 16px ${MONO}`;
  ctx.fillStyle = PALETTE.mint;
  ctx.fillText('PRESS R TO PLAY AGAIN', VIEW.w / 2, 470);

  ctx.font = `12px ${SANS}`;
  ctx.fillStyle = PALETTE.dim;
  ctx.fillText('Tideline · a word game about holding a shore', VIEW.w / 2, 524);
}

export function render(ctx, game, time) {
  drawSky(ctx, time);
  drawSea(ctx, time);
  drawBoardShadow(ctx);
  drawTiles(ctx, game);
  drawWater(ctx, game, time);
  drawTitle(ctx);
  drawPanel(ctx, game);
  drawRibbon(ctx, game);
  if (game.state === 'play' || game.state === 'won' || game.state === 'over') {
    drawTrace(ctx, game, time);
  }
  if (game.state === 'menu') drawMenu(ctx, game, time);
  if (game.state === 'won' || game.state === 'over') drawOver(ctx, game);
}
