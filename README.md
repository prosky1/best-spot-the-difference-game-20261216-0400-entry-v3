# The Tide Ledger II

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/prosky1/best-spot-the-difference-game-20261216-0400-entry-v3/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/prosky1/best-spot-the-difference-game-20261216-0400-entry-v3/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A bright spot-the-difference deduction game. Two big harbour pictures,
thirteen changes, shape-coded markers with green ticks — then accuse the
keeper whose signature (COLOUR+PATTERN, MOVED+MISSING, …) matches the clues.

- 36 charts (12 harbours × 3 tides), 468 registered differences,
  programmatic fairness audit over the whole catalogue.
- Drag the TIDE gauge: high water veils low clues.
- Hint rings, blink-compare, loupe magnifier, rush mode, daily chart,
  synthesized WebAudio, full keyboard play (arrows + Enter, keys 1–6 accuse).
- Static files under `game/`, no build step, no network requests.
  Serve `game/` with any static server and open `index.html`.
- `main.ts` copies `game/` + `screenshots/` to `/output` and writes
  `dossier.json` via the vendored kit library.
