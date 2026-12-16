// Toast line under the panels plus the marker-shape legend.
import { DIFFERENCE_TYPES, TYPE_KEYS } from './difference-types.js';
import { roundRect, text } from './draw-primitives.js';
import { INK } from './palette-bright-harbour.js';

export function drawToast(ctx, state) {
  if (state.elapsed > state.toastUntil && state.phase === 'playing') return;
  const label = state.toast;
  ctx.font = '900 19px system-ui, sans-serif';
  const w = Math.min(1120, ctx.measureText(label).width + 56);
  const x = 640 - w / 2, y = 516;
  roundRect(ctx, x, y, w, 40, 20, 'rgba(23,50,79,0.94)');
  text(ctx, label, 640, y + 21, '900 19px system-ui, sans-serif', '#ffffff');
}
export function legendText() {
  return TYPE_KEYS.map((k) => `${DIFFERENCE_TYPES[k].shape}=${DIFFERENCE_TYPES[k].label}`).join(' · ');
}
export function drawLegend(ctx) {
  text(ctx, `marker shapes: ${legendText()}`, 20, 692 - 8, '700 12px system-ui, sans-serif', '#94a3b8', 'left');
}
