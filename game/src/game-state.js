// One mutable state object threaded through render and input.
import { generateChart } from './chart-generator.js';

export function createState() {
  return {
    chartIndex: 0, chart: generateChart(0), seedSalt: 0,
    mode: 'normal', phase: 'playing',
    score: 0, hearts: 5, mistakes: 0, hintsUsed: 0,
    elapsed: 0, rushLeft: 120, tide: 0.38,
    foundOrder: [], log: [], toast: 'Click a difference in EITHER picture!',
    toastUntil: 6, hintDiffId: null, hintUntil: 0,
    blink: false, loupe: false, paused: false,
    accusedId: null, accuseResult: null,
    mouse: { x: 640, y: 320, inside: null },
    crosshair: { side: 'left', nx: 0.5, ny: 0.5 },
    misses: [], particles: [], buttons: [], suspectRects: [],
    draggingGauge: false, startedAt: 0, best: 0,
  };
}
export function remaining(state) { return state.chart.differences.filter((d) => !d.found).length; }
export function foundCount(state) { return state.chart.differences.filter((d) => d.found).length; }
export function say(state, message, seconds = 4) {
  state.toast = message; state.toastUntil = state.elapsed + seconds;
}
export function loadChart(state, index, seedSalt = state.seedSalt) {
  state.chartIndex = ((index % 36) + 36) % 36;
  state.seedSalt = seedSalt;
  state.chart = generateChart(state.chartIndex, seedSalt);
  state.foundOrder = []; state.log = []; state.hintDiffId = null;
  state.accusedId = null; state.accuseResult = null;
  state.hearts = 5; state.mistakes = 0; state.phase = 'playing';
  state.rushLeft = 120; state.tide = 0.38; state.misses = [];
}
