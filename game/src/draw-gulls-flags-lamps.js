// Flags on poles and quay lamps with warm globes.
import { circle, polygon, line } from './draw-primitives.js';

export function drawFlag(ctx, x, y, s, colour, pattern, flip) {
  line(ctx, x, y - 44 * s, x, y + 44 * s, '#7c4a21', 5);
  polygon(ctx, [[x, y - 44 * s], [x + flip * 46 * s, y - 32 * s], [x, y - 18 * s]], colour);
  if (pattern) polygon(ctx, [[x, y - 44 * s], [x + flip * 24 * s, y - 37 * s], [x, y - 30 * s]], '#ffffff');
  circle(ctx, x, y - 48 * s, 6 * s, '#f59e0b');
  ctx.fillStyle = '#94a3b8'; ctx.fillRect(x - 14 * s, y + 42 * s, 28 * s, 8 * s);
}
export function drawLamp(ctx, x, y, s, colour, pattern) {
  line(ctx, x, y - 34 * s, x, y + 42 * s, '#17324f', 6);
  circle(ctx, x, y - 44 * s, 17 * s, pattern ? colour : '#fde047');
  ctx.strokeStyle = '#17324f'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y - 44 * s, 17 * s, 0, Math.PI * 2); ctx.stroke();
  polygon(ctx, [[x - 20 * s, y - 56 * s], [x, y - 74 * s], [x + 20 * s, y - 56 * s]], colour);
  ctx.fillStyle = '#17324f'; ctx.fillRect(x - 16 * s, y + 40 * s, 32 * s, 9 * s);
}
