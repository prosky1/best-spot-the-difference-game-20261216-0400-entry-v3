// One frame: cream page, giant twin panels, gauge, strips and tools.
import { panelRect } from './config-layout.js';
import { CREAM } from './palette-bright-harbour.js';
import { drawScenePanel } from './draw-scene-panel.js';
import { drawFoundMarker, drawHintRing, drawMissMark } from './markers-shape-coded.js';
import { drawTideGauge } from './tide-gauge-widget.js';
import { drawHud } from './hud-counter-timer.js';
import { drawDeductionStrip } from './deduction-strip.js';
import { drawFoundLog } from './found-log-chips.js';
import { drawControls } from './control-buttons.js';
import { drawToast } from './tutorial-toast.js';
import { drawEndOverlay, drawPaused } from './win-lose-overlay.js';
import { drawParticles } from './particles-confetti.js';
import { drawLoupe } from './loupe-magnifier.js';
import { drawCrosshair } from './input-keyboard.js';
import { blinkShowsOriginal } from './blink-compare.js';
import { text } from './draw-primitives.js';

export function renderFrame(ctx, state, nowSeconds) {
  ctx.fillStyle = CREAM;
  ctx.fillRect(0, 0, 1280, 800);
  drawHud(ctx, state);
  const left = panelRect('left'), right = panelRect('right');
  drawScenePanel(ctx, left, state.chart, 'left', state.tide);
  const rightSide = blinkShowsOriginal(state, nowSeconds) ? 'left' : 'right';
  drawScenePanel(ctx, right, state.chart, rightSide, state.tide);
  ctx.fillStyle = 'rgba(255,253,244,0.92)';
  ctx.beginPath(); ctx.roundRect(left.x + left.w / 2 - 56, left.y + 10, 112, 34, 17); ctx.fill();
  ctx.strokeStyle = '#17324f'; ctx.lineWidth = 2.5; ctx.stroke();
  text(ctx, 'BEFORE', left.x + left.w / 2, left.y + 28, '900 20px system-ui, sans-serif', '#17324f');
  ctx.fillStyle = 'rgba(232,72,63,0.96)';
  ctx.beginPath(); ctx.roundRect(right.x + right.w / 2 - 56, right.y + 10, 112, 34, 17); ctx.fill();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke();
  text(ctx, 'AFTER', right.x + right.w / 2, right.y + 28, '900 20px system-ui, sans-serif', '#ffffff');
  // found markers mirrored on both twins
  state.chart.differences.forEach((diff) => {
    if (!diff.found) return;
    const order = state.foundOrder.indexOf(diff.id) + 1;
    for (const rect of [left, right]) {
      drawFoundMarker(ctx, rect.x + diff.x * rect.w, rect.y + diff.y * rect.h, diff, order);
    }
  });
  if (state.hintDiffId !== null && state.elapsed < state.hintUntil) {
    const diff = state.chart.differences[state.hintDiffId];
    if (diff && !diff.found) {
      for (const rect of [left, right]) {
        drawHintRing(ctx, rect.x + diff.x * rect.w, rect.y + diff.y * rect.h, nowSeconds);
      }
    }
  }
  for (const miss of state.misses) drawMissMark(ctx, miss.x, miss.y, state.elapsed - miss.born);
  drawTideGauge(ctx, state.tide);
  drawDeductionStrip(ctx, state);
  drawFoundLog(ctx, state);
  drawControls(ctx, state);
  drawToast(ctx, state);
  drawParticles(ctx, state);
  drawLoupe(ctx, state);
  if (state.keyboardActive) drawCrosshair(ctx, state);
  drawEndOverlay(ctx, state);
  drawPaused(ctx, state);
}
