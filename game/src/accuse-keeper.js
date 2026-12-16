// Deduction: tally found clue kinds, then accuse one keeper.
import { KEEPERS, keeperById } from './keeper-suspects.js';
import { say } from './game-state.js';

export function clueTally(state) {
  const tally = {};
  for (const d of state.chart.differences) if (d.found) tally[d.type] = (tally[d.type] || 0) + 1;
  return tally;
}
export function leadingClues(state) {
  return Object.entries(clueTally(state)).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([t]) => t.toUpperCase());
}
export function accuseKeeper(state, keeperId, audio) {
  if (state.accusedId) { say(state, 'You already accused a keeper this chart.'); return state.accuseResult; }
  state.accusedId = keeperId;
  const correct = keeperId === state.chart.keeperId;
  state.accuseResult = correct ? 'correct' : 'wrong';
  if (correct) {
    state.score += 300;
    say(state, `✓ ${keeperById(keeperId).name} did it! +300 — the signature matches.`, 6);
    if (audio) audio.win();
  } else {
    state.score = Math.max(0, state.score - 150);
    say(state, `✗ Not ${keeperById(keeperId).name}. The real keeper slips away… −150`, 6);
    if (audio) audio.miss();
  }
  return state.accuseResult;
}
export function suspectOrder() { return KEEPERS; }
