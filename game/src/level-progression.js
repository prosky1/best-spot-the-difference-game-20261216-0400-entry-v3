// Campaign flow across the 36 charts, plus win and lose transitions.
import { loadChart, remaining, say } from './game-state.js';

export function levelLabel(state) { return `CHART ${state.chartIndex + 1}/36`; }
export function nextChart(state) {
  loadChart(state, state.chartIndex + 1);
  say(state, `${state.chart.title}: ${state.chart.differences.length} changes to find!`, 5);
}
export function restartChart(state) {
  loadChart(state, state.chartIndex);
  say(state, 'Chart reset. The keeper has been busy again…', 4);
}
export function checkWin(state, audio) {
  if (remaining(state) === 0 && state.phase === 'playing') {
    state.phase = 'won';
    state.score += 200 + state.hearts * 25;
    if (audio) audio.win();
    return true;
  }
  return false;
}
export function loseChart(state, reason, audio) {
  if (state.phase !== 'playing') return;
  state.phase = 'lost';
  state.loseReason = reason;
  if (audio) audio.lose();
}
