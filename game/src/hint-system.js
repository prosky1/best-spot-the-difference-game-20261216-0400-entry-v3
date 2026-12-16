// Hints ring one unfound difference and name its quadrant in words.
import { say } from './game-state.js';

export function quadrantName(diff) {
  const vertical = diff.y < 0.34 ? 'top' : diff.y > 0.68 ? 'bottom' : 'middle';
  const horizontal = diff.x < 0.34 ? 'left' : diff.x > 0.68 ? 'right' : 'centre';
  return `${vertical}-${horizontal}`;
}
export function useHint(state, audio) {
  const open = state.chart.differences.filter((d) => !d.found);
  if (!open.length || state.phase !== 'playing') return null;
  const diff = open[state.hintsUsed % open.length];
  state.hintsUsed += 1;
  state.hintDiffId = diff.id;
  state.hintUntil = state.elapsed + 3;
  state.score = Math.max(0, state.score - 25);
  say(state, `Hint: look ${quadrantName(diff)} — a ${diff.type.toUpperCase()} clue hides there.`, 3.5);
  if (audio) audio.hint();
  return diff;
}
