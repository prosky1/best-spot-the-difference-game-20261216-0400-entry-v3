// Sky painters: sun with rays, puffy clouds, kites and gulls.
import { circle, polygon, line } from './draw-primitives.js';

export function drawSun(ctx, x, y, s, colour, pattern) {
  ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    line(ctx, x + Math.cos(a) * 30 * s, y + Math.sin(a) * 30 * s, x + Math.cos(a) * 42 * s, y + Math.sin(a) * 42 * s, '#f59e0b', 5);
  }
  circle(ctx, x, y, 27 * s, colour === '#facc15' ? colour : '#ffd23f');
  if (pattern) { circle(ctx, x - 9 * s, y - 6 * s, 5 * s, '#e8483f'); circle(ctx, x + 10 * s, y + 8 * s, 5 * s, '#2563eb'); }
  circle(ctx, x - 8 * s, y - 3 * s, 3 * s, '#17324f'); circle(ctx, x + 8 * s, y - 3 * s, 3 * s, '#17324f');
}
export function drawCloud(ctx, x, y, s, colour, pattern) {
  const fill = pattern ? '#fbcfe8' : '#ffffff';
  circle(ctx, x - 26 * s, y + 6 * s, 18 * s, fill); circle(ctx, x, y - 6 * s, 24 * s, fill);
  circle(ctx, x + 28 * s, y + 6 * s, 18 * s, fill);
  ctx.fillStyle = fill; ctx.fillRect(x - 42 * s, y, 84 * s, 16 * s);
  if (colour !== '#ffffff') circle(ctx, x, y + 2 * s, 9 * s, colour);
}
export function drawGull(ctx, x, y, s, colour) {
  ctx.strokeStyle = colour; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x - 16 * s, y, 16 * s, Math.PI * 1.15, Math.PI * 1.95); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 16 * s, y, 16 * s, Math.PI * 1.05, Math.PI * 1.85); ctx.stroke();
  circle(ctx, x, y + 2 * s, 5 * s, colour);
}
export function drawKite(ctx, x, y, s, colour, pattern) {
  polygon(ctx, [[x, y - 30 * s], [x + 22 * s, y], [x, y + 34 * s], [x - 22 * s, y]], colour);
  polygon(ctx, [[x, y - 30 * s], [x + 22 * s, y], [x, y]], pattern ? '#ffffff' : '#facc15');
  line(ctx, x, y + 34 * s, x - 14 * s, y + 58 * s, '#17324f', 2.5);
  circle(ctx, x - 7 * s, y + 46 * s, 4 * s, '#e8483f'); circle(ctx, x - 12 * s, y + 56 * s, 4 * s, '#2563eb');
}
