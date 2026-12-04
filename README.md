# Tideline

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/dvelm/tideline/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/dvelm/tideline/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A small word game about holding a shore. You are on a sandbar of letter tiles at
night, and the sea is coming in. Spell words across touching tiles to push it
back; the words are the only wall you have.

![Tideline's how-to screen](screenshots/1-how.jpg)

## The twist

Every word holds the water for the length of its letters past the third: three
letters do nothing, four hold the line, five push the sea back two rows, six
push it back three. After each word a new wave climbs — one row at first, two
from the fourth wave, three from the eighth. Flood the top row and the sandbar
is lost; survive ten waves and it is yours.

So the board is a budget. A long word buys you a wider choice next wave, but the
tiles it uses are gone from that spot, and the water takes the lowest rows first.
A short word is a way to spend a wave cheaply, not a way to win.

![Mid-survey, with SHELL traced across the bar](screenshots/2-play.jpg)

## Playing

Press on a letter and drag across touching tiles — sideways, up, down or
diagonally — to trace a word. Slide back onto the previous tile to take a letter
off. Let go and the word is committed, or rejected if the tide book has never
heard of it. A word may not use the same tile twice.

`Enter` starts a run and commits a word; `R` starts over; `Esc` clears a trace.
The panel keeps the rules and your last words on screen while you play.

![The end of a run](screenshots/3-over.jpg)

## Running it

No build step and no dependencies: plain canvas 2D and ES modules under `game/`.

```bash
node serve.ts        # serves game/ on http://localhost:8080
```

Open <http://localhost:8080>. Add `?shot=how`, `?shot=play` or `?shot=over` to
load one of the fixed frames the screenshots were taken from.

`main.ts` is the entry point for the bounty hand-in: it copies `game/` and
`screenshots/` to the output directory and writes `dossier.json`.

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Source outline

- `game/index.html` — the page and its canvas
- `game/src/config.js` — board geometry, palette and the rules' numbers
- `game/src/words.js` — the tide book: the words the game accepts
- `game/src/grid.js` — seeded letter board, adjacency, flooding
- `game/src/game.js` — tracing, scoring, the rising sea, win and loss
- `game/src/render.js` — sky, sea, tiles, trace, readout panel, cards
- `game/src/main.js` — pointer input, the frame loop, screenshot presets
- `serve.ts` — a tiny static server for local play
- `main.ts` — the bounty hand-in

## License

MIT — see [LICENSE](LICENSE).
