// Quay houses with big roofs, doors, windows and awnings.
import { polygon, roundRect, stripes } from './draw-primitives.js';

export function drawHouse(ctx, x, y, s, colour, pattern) {
  roundRect(ctx, x - 38 * s, y - 6 * s, 76 * s, 58 * s, 4, '#fff7e0');
  polygon(ctx, [[x - 48 * s, y - 4 * s], [x, y - 46 * s], [x + 48 * s, y - 4 * s]], colour);
  if (pattern) { ctx.save(); ctx.beginPath(); ctx.moveTo(x - 48 * s, y - 4 * s); ctx.lineTo(x, y - 46 * s); ctx.lineTo(x + 48 * s, y - 4 * s); ctx.closePath(); ctx.clip(); stripes(ctx, x - 50 * s, y - 48 * s, 100 * s, 46 * s, '#ffffff'); ctx.restore(); }
  roundRect(ctx, x - 10 * s, y + 20 * s, 20 * s, 32 * s, 8, '#7c4a21');
  roundRect(ctx, x - 32 * s, y + 10 * s, 16 * s, 16 * s, 3, '#7dd3fc');
  roundRect(ctx, x + 16 * s, y + 10 * s, 16 * s, 16 * s, 3, '#7dd3fc');
  ctx.fillStyle = '#17324f'; ctx.fillRect(x + 24 * s, y - 40 * s, 10 * s, 22 * s);
}
export function drawAwning(ctx, x, y, s, colour, pattern) {
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 === 0 ? colour : '#ffffff';
    if (pattern && i % 2 === 1) ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(x - 42 * s + i * 17 * s, y - 16 * s);
    ctx.lineTo(x - 34 * s + i * 17 * s, y + 8 * s);
    ctx.lineTo(x - 17 * s + i * 17 * s, y + 8 * s);
    ctx.lineTo(x - 25 * s + i * 17 * s, y - 16 * s);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#7c4a21'; ctx.fillRect(x - 38 * s, y + 8 * s, 76 * s, 8 * s);
  ctx.fillRect(x - 34 * s, y + 16 * s, 6 * s, 26 * s); ctx.fillRect(x + 28 * s, y + 16 * s, 6 * s, 26 * s);
}
export function drawTree(ctx, x, y, s, colour, pattern) {
  ctx.fillStyle = '#7c4a21'; ctx.fillRect(x - 5 * s, y + 6 * s, 10 * s, 42 * s);
  const leaf = pattern ? '#84cc16' : '#22a06b';
  for (const [dx, dy, r] of [[0, -26, 30], [-24, -6, 22], [24, -6, 22]]) {
    ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fillStyle = leaf; ctx.fill();
  }
  for (const [dx, dy] of [[-14, -22], [12, -34], [20, -4], [-24, -2]]) {
    ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, 5 * s, 0, Math.PI * 2); ctx.fillStyle = colour; ctx.fill();
  }
}
