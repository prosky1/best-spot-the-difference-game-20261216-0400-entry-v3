// Harbour crane lifting a crate, plus stacked cargo crates.
import { line, roundRect } from './draw-primitives.js';

export function drawCrane(ctx, x, y, s, colour, pattern) {
  line(ctx, x - 8 * s, y + 58 * s, x - 8 * s, y - 58 * s, colour, 9);
  line(ctx, x - 8 * s, y - 58 * s, x + 52 * s, y - 58 * s, colour, 8);
  line(ctx, x - 8 * s, y - 58 * s, x - 34 * s, y - 30 * s, colour, 6);
  line(ctx, x + 44 * s, y - 58 * s, x + 44 * s, y - 14 * s, '#17324f', 3);
  roundRect(ctx, x + 28 * s, y - 14 * s, 32 * s, 30 * s, 3, pattern ? '#f59e0b' : '#c98a4b');
  ctx.strokeStyle = '#7c4a21'; ctx.lineWidth = 3;
  ctx.strokeRect(x + 28 * s, y - 14 * s, 32 * s, 30 * s);
  line(ctx, x + 28 * s, y - 14 * s, x + 60 * s, y + 16 * s, '#7c4a21', 3);
  roundRect(ctx, x - 30 * s, y + 44 * s, 46 * s, 16 * s, 4, '#17324f');
  ctx.beginPath(); ctx.arc(x - 18 * s, y + 64 * s, 8 * s, 0, Math.PI * 2); ctx.fillStyle = '#334155'; ctx.fill();
  ctx.beginPath(); ctx.arc(x + 4 * s, y + 64 * s, 8 * s, 0, Math.PI * 2); ctx.fill();
}
export function drawCrate(ctx, x, y, s, colour, pattern) {
  roundRect(ctx, x - 28 * s, y - 24 * s, 56 * s, 50 * s, 4, pattern ? colour : '#d9a05b');
  ctx.strokeStyle = '#7c4a21'; ctx.lineWidth = 4; ctx.strokeRect(x - 28 * s, y - 24 * s, 56 * s, 50 * s);
  line(ctx, x - 28 * s, y - 24 * s, x + 28 * s, y + 26 * s, '#7c4a21', 4);
  line(ctx, x + 28 * s, y - 24 * s, x - 28 * s, y + 26 * s, '#7c4a21', 4);
  roundRect(ctx, x - 18 * s, y - 52 * s, 36 * s, 28 * s, 4, colour);
  ctx.strokeRect(x - 18 * s, y - 52 * s, 36 * s, 28 * s);
}
