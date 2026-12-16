// Loupe: a magnifying circle that redraws the scene enlarged.
import { panelRect } from './config-layout.js';
import { drawScenePanel } from './draw-scene-panel.js';

export function drawLoupe(ctx, state) {
  if (!state.loupe || !state.mouse.inside) return;
  const side = state.mouse.inside;
  const rect = panelRect(side);
  const { x, y } = state.mouse;
  const r = 92, zoom = 2.1;
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.clip();
  ctx.translate(x, y); ctx.scale(zoom, zoom); ctx.translate(-x, -y);
  drawScenePanel(ctx, rect, state.chart, side, state.tide);
  ctx.restore();
  ctx.strokeStyle = '#17324f'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, r - 5, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#17324f'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + r * 0.72, y + r * 0.72); ctx.lineTo(x + r * 1.12, y + r * 1.12); ctx.stroke();
}
