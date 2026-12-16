// Vertical tide gauge between the twins: drag it to raise or lower the sea.
import { GAUGE } from './config-layout.js';
import { roundRect, circle, text } from './draw-primitives.js';

export function gaugeHandleY(tide) { return GAUGE.y + 54 + (1 - tide) * (GAUGE.height - 108); }
export function tideFromGaugeY(y) {
  const t = 1 - (y - (GAUGE.y + 54)) / (GAUGE.height - 108);
  return Math.min(1, Math.max(0, t));
}
export function drawTideGauge(ctx, tide) {
  roundRect(ctx, GAUGE.x, GAUGE.y, GAUGE.width, GAUGE.height, 16, '#fffdf4');
  ctx.strokeStyle = '#17324f'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(GAUGE.x, GAUGE.y, GAUGE.width, GAUGE.height, 16); ctx.stroke();
  text(ctx, 'TIDE', GAUGE.x + 24, GAUGE.y + 24, '900 15px system-ui, sans-serif', '#17324f');
  const trackX = GAUGE.x + 24, top = GAUGE.y + 54, bottom = GAUGE.y + GAUGE.height - 54;
  roundRect(ctx, trackX - 7, top, 14, bottom - top, 7, '#bae6fd');
  const hy = gaugeHandleY(tide);
  roundRect(ctx, trackX - 7, hy, 14, bottom - hy, 7, '#0284c7');
  for (let i = 0; i <= 4; i++) {
    const y = top + (i / 4) * (bottom - top);
    ctx.fillStyle = '#17324f'; ctx.fillRect(GAUGE.x + 6, y - 1, 9, 3); ctx.fillRect(GAUGE.x + GAUGE.width - 15, y - 1, 9, 3);
  }
  circle(ctx, trackX, hy, 19, '#e8483f');
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(trackX, hy, 19, 0, Math.PI * 2); ctx.stroke();
  text(ctx, '↕', trackX, hy + 1, '900 20px system-ui, sans-serif', '#ffffff');
  text(ctx, tide > 0.62 ? 'HIGH' : tide < 0.3 ? 'LOW' : 'MID', trackX, GAUGE.y + GAUGE.height - 24, '900 14px system-ui, sans-serif', '#0284c7');
}
