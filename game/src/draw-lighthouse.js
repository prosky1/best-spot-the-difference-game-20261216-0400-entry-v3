// Striped lighthouse with a lamp room and gallery rail.
import { circle, polygon, roundRect } from './draw-primitives.js';

export function drawLighthouse(ctx, x, y, s, colour, pattern) {
  polygon(ctx, [[x - 20 * s, y + 58 * s], [x - 13 * s, y - 34 * s], [x + 13 * s, y - 34 * s], [x + 20 * s, y + 58 * s]], '#ffffff');
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x - 20 * s, y + 58 * s); ctx.lineTo(x - 13 * s, y - 34 * s);
  ctx.lineTo(x + 13 * s, y - 34 * s); ctx.lineTo(x + 20 * s, y + 58 * s); ctx.closePath(); ctx.clip();
  ctx.fillStyle = colour;
  const bands = pattern ? [0.78, 0.48, 0.18, -0.12] : [0.62, 0.05];
  for (const t of bands) ctx.fillRect(x - 24 * s, y + (58 - 92 * t) * s - 11 * s, 48 * s, 22 * s);
  ctx.restore();
  roundRect(ctx, x - 17 * s, y - 46 * s, 34 * s, 14 * s, 3, '#17324f');
  roundRect(ctx, x - 11 * s, y - 62 * s, 22 * s, 17 * s, 3, '#fde047');
  polygon(ctx, [[x - 15 * s, y - 62 * s], [x, y - 80 * s], [x + 15 * s, y - 62 * s]], colour);
  circle(ctx, x, y - 53 * s, 5 * s, '#fff7cc');
  roundRect(ctx, x - 7 * s, y + 34 * s, 14 * s, 24 * s, 6, '#17324f');
}
