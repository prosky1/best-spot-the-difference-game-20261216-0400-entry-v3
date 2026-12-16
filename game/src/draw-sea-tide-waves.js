// Sea, quay and the tide waterline that can swallow low differences.
import { SKY_TOP, SKY_LOW, SEA_TOP, SEA_LOW, SAND } from './palette-bright-harbour.js';

export function waterlineY(rect, tide) { return rect.y + rect.h * (0.80 - tide * 0.16); }
export function drawBackdrop(ctx, rect, tide) {
  const sky = ctx.createLinearGradient(0, rect.y, 0, rect.y + rect.h * 0.7);
  sky.addColorStop(0, SKY_TOP); sky.addColorStop(1, SKY_LOW);
  ctx.fillStyle = sky; ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  // distant headland
  ctx.fillStyle = '#7fc8a9';
  ctx.beginPath(); ctx.moveTo(rect.x, rect.y + rect.h * 0.62);
  ctx.quadraticCurveTo(rect.x + rect.w * 0.3, rect.y + rect.h * 0.42, rect.x + rect.w * 0.55, rect.y + rect.h * 0.62);
  ctx.quadraticCurveTo(rect.x + rect.w * 0.8, rect.y + rect.h * 0.5, rect.x + rect.w, rect.y + rect.h * 0.62);
  ctx.lineTo(rect.x + rect.w, rect.y + rect.h * 0.7); ctx.lineTo(rect.x, rect.y + rect.h * 0.7); ctx.closePath(); ctx.fill();
  // quay
  ctx.fillStyle = SAND; ctx.fillRect(rect.x, rect.y + rect.h * 0.63, rect.w, rect.h * 0.09);
  ctx.fillStyle = '#d9a94f'; ctx.fillRect(rect.x, rect.y + rect.h * 0.63, rect.w, 5);
  const wy = waterlineY(rect, tide);
  const sea = ctx.createLinearGradient(0, wy, 0, rect.y + rect.h);
  sea.addColorStop(0, SEA_TOP); sea.addColorStop(1, SEA_LOW);
  ctx.fillStyle = sea; ctx.fillRect(rect.x, wy, rect.w, rect.y + rect.h - wy);
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3;
  for (let row = 0; row < 3; row++) {
    ctx.beginPath();
    for (let x = 0; x <= rect.w; x += 18) {
      const yy = wy + 12 + row * 26 + Math.sin((x + row * 40) / 34) * 4;
      x === 0 ? ctx.moveTo(rect.x + x, yy) : ctx.lineTo(rect.x + x, yy);
    }
    ctx.stroke();
  }
  return wy;
}
export function drawTideVeil(ctx, rect, tide) {
  // High water veils low objects: lower the gauge to inspect them.
  if (tide < 0.62) return;
  const wy = waterlineY(rect, tide);
  ctx.fillStyle = 'rgba(20,125,158,0.45)';
  ctx.fillRect(rect.x, wy, rect.w, rect.y + rect.h - wy);
}
