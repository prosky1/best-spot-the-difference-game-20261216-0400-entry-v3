// Shape-coded found markers: shape = kind, number = order, green tick = done.
import { typeInfo } from './difference-types.js';
import { circle, text } from './draw-primitives.js';

function shapePath(ctx, shape, x, y, r) {
  ctx.beginPath();
  if (shape === 'circle') { ctx.arc(x, y, r, 0, Math.PI * 2); return; }
  const sides = { triangle: 3, square: 4, diamond: 4, pentagon: 5, hexagon: 6 }[shape] || 5;
  const rot = shape === 'diamond' ? 0 : -Math.PI / 2;
  for (let i = 0; i < sides; i++) {
    const a = rot + (i / sides) * Math.PI * 2;
    const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath();
}
export function drawFoundMarker(ctx, x, y, diff, order, pulse = 0) {
  const info = typeInfo(diff.type);
  const r = 40 + pulse * 4;
  shapePath(ctx, info.shape, x, y, r + 5);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 9; ctx.stroke();
  shapePath(ctx, info.shape, x, y, r);
  ctx.strokeStyle = info.colour; ctx.lineWidth = 6; ctx.stroke();
  // number badge, top-left
  circle(ctx, x - r * 0.78, y - r * 0.78, 15, info.colour);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x - r * 0.78, y - r * 0.78, 15, 0, Math.PI * 2); ctx.stroke();
  text(ctx, String(order), x - r * 0.78, y - r * 0.78 + 1, '900 17px system-ui, sans-serif', '#ffffff');
  // green tick badge, top-right
  circle(ctx, x + r * 0.78, y - r * 0.78, 15, '#16a34a');
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x + r * 0.78, y - r * 0.78, 15, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x + r * 0.78 - 7, y - r * 0.78);
  ctx.lineTo(x + r * 0.78 - 2, y - r * 0.78 + 6);
  ctx.lineTo(x + r * 0.78 + 8, y - r * 0.78 - 6);
  ctx.stroke();
}
export function drawHintRing(ctx, x, y, t) {
  const r = 46 + Math.sin(t * 6) * 7;
  ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 6; ctx.setLineDash([12, 8]);
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
}
export function drawMissMark(ctx, x, y, age) {
  const a = Math.max(0, 1 - age);
  ctx.strokeStyle = `rgba(232,72,63,${a})`; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 16, y - 16); ctx.lineTo(x + 16, y + 16);
  ctx.moveTo(x + 16, y - 16); ctx.lineTo(x - 16, y + 16);
  ctx.stroke();
}
