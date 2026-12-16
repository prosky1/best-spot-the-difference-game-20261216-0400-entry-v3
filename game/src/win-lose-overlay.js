// Win and lose overlays keep the twin panels visible behind them.
import { remaining, foundCount } from './game-state.js';
import { keeperById } from './keeper-suspects.js';
import { roundRect, text } from './draw-primitives.js';
import { INK } from './palette-bright-harbour.js';

export function drawEndOverlay(ctx, state) {
  if (state.phase === 'playing') return;
  ctx.fillStyle = 'rgba(255,246,223,0.72)';
  ctx.fillRect(0, 76, 1280, 482);
  const won = state.phase === 'won';
  roundRect(ctx, 340, 196, 600, 252, 26, '#fffdf4');
  ctx.strokeStyle = won ? '#16a34a' : '#e8483f'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(340, 196, 600, 252, 26); ctx.stroke();
  text(ctx, won ? '🏆 CHART SOLVED!' : '🌊 THE TIDE WINS', 640, 248, '900 46px Georgia, serif', won ? '#16a34a' : '#e8483f');
  const keeper = keeperById(state.chart.keeperId);
  text(ctx, won
    ? `All 13 found. Keeper: ${keeper.name}, ${keeper.role}.`
    : `${state.loseReason || 'Out of chances.'} ${foundCount(state)}/13 found, ${remaining(state)} still hidden.`,
    640, 298, '700 20px system-ui, sans-serif', INK);
  text(ctx, `Score ★ ${state.score} · Best ★ ${Math.max(state.best, state.score)} · Mistakes ${state.mistakes} · Hints ${state.hintsUsed}`,
    640, 336, '900 21px system-ui, sans-serif', INK);
  text(ctx, won ? 'Press NEXT ▶ or key N for the next harbour' : 'Press ↻ RESTART or key R to try this chart again',
    640, 384, '800 19px system-ui, sans-serif', '#475569');
  if (state.accuseResult === 'correct') text(ctx, '✓ Keeper correctly accused: +300', 640, 416, '900 18px system-ui, sans-serif', '#16a34a');
}
export function drawPaused(ctx, state) {
  if (!state.paused) return;
  ctx.fillStyle = 'rgba(23,50,79,0.55)'; ctx.fillRect(0, 0, 1280, 800);
  text(ctx, '⏸ PAUSED — press Space to resume', 640, 400, '900 42px system-ui, sans-serif', '#ffffff');
}
