// Buoys, barrels, life rings, anchors and ship wheels.
import { circle, polygon, line, roundRect } from './draw-primitives.js';

export function drawBuoy(ctx, x, y, s, colour, pattern) {
  polygon(ctx, [[x - 22 * s, y + 18 * s], [x, y - 30 * s], [x + 22 * s, y + 18 * s]], colour);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 15 * s, y - 6 * s, 30 * s, pattern ? 14 * s : 8 * s);
  circle(ctx, x, y - 36 * s, 8 * s, '#fde047');
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(x, y + 24 * s, 30 * s, 6 * s, 0, 0, Math.PI * 2); ctx.stroke();
}
export function drawBarrel(ctx, x, y, s, colour, pattern) {
  roundRect(ctx, x - 22 * s, y - 32 * s, 44 * s, 64 * s, 12, colour);
  ctx.fillStyle = pattern ? '#fde047' : '#ffffff';
  ctx.fillRect(x - 22 * s, y - 14 * s, 44 * s, 9 * s);
  ctx.fillRect(x - 22 * s, y + 12 * s, 44 * s, 9 * s);
  ctx.strokeStyle = '#17324f'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(x, y - 32 * s, 22 * s, 7 * s, 0, 0, Math.PI * 2); ctx.stroke();
}
export function drawLifeRing(ctx, x, y, s, colour, pattern) {
  circle(ctx, x, y, 28 * s, '#ffffff');
  ctx.strokeStyle = colour; ctx.lineWidth = 13 * s;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.arc(x, y, 21 * s, i * Math.PI / 2 + 0.25, i * Math.PI / 2 + 1.15); ctx.stroke();
  }
  if (pattern) circle(ctx, x, y, 9 * s, '#fde047');
  line(ctx, x, y - 28 * s, x, y - 44 * s, '#7c4a21', 4);
}
export function drawAnchor(ctx, x, y, s, colour, pattern) {
  ctx.strokeStyle = colour; ctx.lineWidth = 8; ctx.lineCap = 'round';
  line(ctx, x, y - 30 * s, x, y + 30 * s, colour, 8);
  line(ctx, x - 20 * s, y - 14 * s, x + 20 * s, y - 14 * s, colour, 7);
  ctx.beginPath(); ctx.arc(x, y + 8 * s, 26 * s, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  polygon(ctx, [[x - 30 * s, y + 16 * s], [x - 14 * s, y + 12 * s], [x - 22 * s, y + 30 * s]], colour);
  polygon(ctx, [[x + 30 * s, y + 16 * s], [x + 14 * s, y + 12 * s], [x + 22 * s, y + 30 * s]], colour);
  circle(ctx, x, y - 38 * s, 9 * s, pattern ? '#fde047' : '#ffffff');
  ctx.strokeStyle = colour; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y - 38 * s, 9 * s, 0, Math.PI * 2); ctx.stroke();
}
export function drawWheel(ctx, x, y, s, colour, pattern) {
  ctx.strokeStyle = '#7c4a21'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(x, y, 28 * s, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    line(ctx, x, y, x + Math.cos(a) * 38 * s, y + Math.sin(a) * 38 * s, '#7c4a21', 5);
    circle(ctx, x + Math.cos(a) * 40 * s, y + Math.sin(a) * 40 * s, 5 * s, colour);
  }
  circle(ctx, x, y, 10 * s, pattern ? '#fde047' : colour);
}
