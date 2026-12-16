// Pointer input: panels, tide gauge dragging, suspects and buttons.
import { PANEL, GAUGE, panelRect } from './config-layout.js';
import { tideFromGaugeY } from './tide-gauge-widget.js';
import { markAt } from './marking-differences.js';
import { accuseKeeper } from './accuse-keeper.js';
import { say } from './game-state.js';

function inside(x, y, r) { return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h; }

export function attachPointer(canvas, state, audio, actions) {
  function toStage(event) {
    const box = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - box.left) * (1280 / box.width),
      y: (event.clientY - box.top) * (800 / box.height),
    };
  }
  canvas.addEventListener('pointermove', (event) => {
    const p = toStage(event);
    state.mouse.x = p.x; state.mouse.y = p.y;
    state.mouse.inside = inside(p.x, p.y, panelRect('left')) ? 'left'
      : inside(p.x, p.y, panelRect('right')) ? 'right' : null;
    if (state.draggingGauge) {
      state.tide = tideFromGaugeY(p.y);
      if (state.tide > 0.62) say(state, 'High water: low clues are veiled. Drag down to inspect them.', 2.5);
    }
  });
  canvas.addEventListener('pointerdown', (event) => {
    audio.unlock();
    const p = toStage(event);
    if (p.x >= GAUGE.x - 6 && p.x <= GAUGE.x + GAUGE.width + 6 && p.y >= PANEL.y && p.y <= PANEL.y + PANEL.height) {
      state.draggingGauge = true;
      state.tide = tideFromGaugeY(p.y);
      audio.click();
      return;
    }
    for (const rect of state.suspectRects) {
      if (inside(p.x, p.y, rect)) { accuseKeeper(state, rect.keeperId, audio); return; }
    }
    for (const button of state.buttons) {
      if (inside(p.x, p.y, button)) { actions[button.id] && actions[button.id](); return; }
    }
    for (const side of ['left', 'right']) {
      const rect = panelRect(side);
      if (inside(p.x, p.y, rect)) {
        markAt(state, side, (p.x - rect.x) / rect.w, (p.y - rect.y) / rect.h, audio);
        return;
      }
    }
  });
  window.addEventListener('pointerup', () => { state.draggingGauge = false; });
}
