// Sailboats with triangular sails, hulls and wake ripples.
import { polygon, line, stripes } from './draw-primitives.js';

export function drawBoat(ctx, x, y, s, colour, pattern, flip, hullColour) {
  line(ctx, x, y - 52 * s, x, y + 14 * s, '#7c4a21', 5);
  polygon(ctx, [[x + 4 * s, y - 50 * s], [x + 4 * s, y + 8 * s], [x + flip * 42 * s, y + 8 * s]], '#ffffff');
  if (pattern) { ctx.save(); ctx.beginPath(); ctx.moveTo(x + 4 * s, y - 50 * s); ctx.lineTo(x + 4 * s, y + 8 * s); ctx.lineTo(x + flip * 42 * s, y + 8 * s); ctx.closePath(); ctx.clip(); stripes(ctx, x - 44 * s, y - 52 * s, 90 * s, 62 * s, colour); ctx.restore(); }
  polygon(ctx, [[x - 4 * s, y - 42 * s], [x - 4 * s, y + 8 * s], [x - flip * 30 * s, y + 8 * s]], colour);
  polygon(ctx, [[x - 46 * s, y + 14 * s], [x + 46 * s, y + 14 * s], [x + 32 * s, y + 36 * s], [x - 32 * s, y + 36 * s]], hullColour || colour);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 46 * s, y + 14 * s, 92 * s, 6 * s);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(x, y + 44 * s, 44 * s, 7 * s, 0, 0, Math.PI * 2); ctx.stroke();
}
