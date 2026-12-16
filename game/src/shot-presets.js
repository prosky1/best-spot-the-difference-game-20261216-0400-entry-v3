// Screenshot presets (?shot=cover|accuse|rush|win): real game states,
// reached through the same find/accuse code paths a player uses.
import { loadChart, say } from './game-state.js';
import { forceFind } from './marking-differences.js';
import { accuseKeeper } from './accuse-keeper.js';
import { keeperById } from './keeper-suspects.js';

function findSpread(state, count) {
  // Prefer well-spread, high-visibility differences for the cover.
  const signature = keeperById(state.chart.keeperId).signature;
  const sorted = state.chart.differences.slice().sort((a, b) =>
    (signature.includes(b.type) - signature.includes(a.type))
    || ((a.y > 0.86) - (b.y > 0.86)) || (a.y - b.y));
  const picks = [];
  for (const diff of sorted) {
    if (picks.every((p) => Math.hypot(p.x - diff.x, p.y - diff.y) > 0.24)) picks.push(diff);
    if (picks.length >= count) break;
  }
  for (const diff of sorted) {
    if (picks.length >= count) break;
    if (!picks.includes(diff)) picks.push(diff);
  }
  picks.forEach((diff) => forceFind(state, diff));
}
export function applyShotPreset(state, shot) {
  if (!shot) return false;
  loadChart(state, 2);
  state.elapsed = 74;
  if (shot === 'cover') {
    findSpread(state, 6);
    state.score = 760; state.hearts = 5;
    say(state, '6 marked with shape-coded rings — 7 changes still hide!', 999);
  } else if (shot === 'accuse') {
    findSpread(state, 9);
    state.score = 1240;
    accuseKeeper(state, state.chart.keeperId, null);
    state.toastUntil = state.elapsed + 999;
  } else if (shot === 'rush') {
    state.mode = 'rush'; state.rushLeft = 47;
    findSpread(state, 4);
    state.score = 540; state.hearts = 4; state.mistakes = 1;
    say(state, 'RUSH: 9 LEFT and 0:47 on the clock — blink & loupe are your friends!', 999);
  } else if (shot === 'win') {
    findSpread(state, 13);
    state.score = 1980;
    accuseKeeper(state, state.chart.keeperId, null);
    state.phase = 'won';
    say(state, 'Chart solved!', 999);
  } else {
    return false;
  }
  return true;
}
