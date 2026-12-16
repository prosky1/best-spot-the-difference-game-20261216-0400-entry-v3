// Top bar: title, the giant LEFT counter, clock, hearts and score.
import { remaining, foundCount } from './game-state.js';
import { heartsText } from './scoring-hearts.js';
import { clockLabel } from './timer-rush-mode.js';
import { levelLabel } from './level-progression.js';
import { roundRect, text } from './draw-primitives.js';
import { INK, CORAL, PAPER } from './palette-bright-harbour.js';

export function drawHud(ctx, state) {
  text(ctx, 'THE TIDE LEDGER II', 20, 30, '900 34px Georgia, serif', INK, 'left');
  text(ctx, `${state.chart.title} · ${levelLabel(state)} · 13 changes`, 20, 58, '700 16px system-ui, sans-serif', '#475569', 'left');
  // giant counter pill, readable in one second at thumbnail size
  const left = remaining(state);
  roundRect(ctx, 528, 8, 224, 58, 29, left === 0 ? '#16a34a' : CORAL);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(528, 8, 224, 58, 29); ctx.stroke();
  text(ctx, left === 0 ? 'ALL FOUND ✓' : `${left} LEFT`, 640, 38, left === 0 ? '900 31px system-ui, sans-serif' : '900 40px system-ui, sans-serif', '#ffffff');
  if (left > 0) text(ctx, `${foundCount(state)} found ✓`, 516, 38, '900 16px system-ui, sans-serif', '#16a34a', 'right');
  // right chips
  const chips = [
    { label: clockLabel(state), w: 118, danger: state.mode === 'rush' && state.rushLeft < 20 },
    { label: heartsText(state), w: 118 },
    { label: `★ ${state.score}`, w: 118 },
  ];
  let x = 776;
  for (const chip of chips) {
    roundRect(ctx, x, 12, chip.w, 46, 14, chip.danger ? '#fee2e2' : PAPER);
    ctx.strokeStyle = chip.danger ? CORAL : INK; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(x, 12, chip.w, 46, 14); ctx.stroke();
    text(ctx, chip.label, x + chip.w / 2, 36, '900 22px system-ui, sans-serif', chip.danger ? CORAL : INK);
    x += chip.w + 10;
  }
  if (state.mode === 'rush') text(ctx, 'RUSH MODE', 1180, 68, '900 14px system-ui, sans-serif', CORAL);
}
