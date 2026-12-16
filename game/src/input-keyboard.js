// Keyboard play: arrows move a crosshair, Enter marks, letters use tools.
import { KEEPERS } from './keeper-suspects.js';
import { markAt } from './marking-differences.js';
import { accuseKeeper } from './accuse-keeper.js';

export function attachKeyboard(state, audio, actions) {
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const cross = state.crosshair;
    if (key.startsWith('arrow') || key === 'tab') state.keyboardActive = true;
    const step = event.shiftKey ? 0.02 : 0.045;
    if (key === 'arrowleft') { cross.nx = Math.max(0.02, cross.nx - step); event.preventDefault(); }
    else if (key === 'arrowright') { cross.nx = Math.min(0.98, cross.nx + step); event.preventDefault(); }
    else if (key === 'arrowup') { cross.ny = Math.max(0.03, cross.ny - step); event.preventDefault(); }
    else if (key === 'arrowdown') { cross.ny = Math.min(0.97, cross.ny + step); event.preventDefault(); }
    else if (key === 'tab') { cross.side = cross.side === 'left' ? 'right' : 'left'; event.preventDefault(); }
    else if (key === 'enter') { audio.unlock(); markAt(state, cross.side, cross.nx, cross.ny, audio); }
    else if (key === ' ') { state.paused = !state.paused; event.preventDefault(); }
    else if (key >= '1' && key <= '6') { audio.unlock(); accuseKeeper(state, KEEPERS[Number(key) - 1].id, audio); }
    else if (key === 'h') actions.hint();
    else if (key === 'b') actions.blink();
    else if (key === 'l') actions.loupe();
    else if (key === 'u') actions.rush();
    else if (key === 'd') actions.daily();
    else if (key === 'r') actions.restart();
    else if (key === 'n') actions.next();
    else if (key === 'q') state.tide = Math.max(0, state.tide - 0.08);
    else if (key === 'e') state.tide = Math.min(1, state.tide + 0.08);
  });
}
export function drawCrosshair(ctx, state) {
  const rect = state.crosshair.side === 'left'
    ? { x: 18, y: 76, w: 590, h: 482 } : { x: 672, y: 76, w: 590, h: 482 };
  const x = rect.x + state.crosshair.nx * rect.w;
  const y = rect.y + state.crosshair.ny * rect.h;
  ctx.strokeStyle = 'rgba(23,50,79,0.75)'; ctx.lineWidth = 3; ctx.setLineDash([7, 6]);
  ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x - 34, y); ctx.lineTo(x - 12, y); ctx.moveTo(x + 12, y); ctx.lineTo(x + 34, y);
  ctx.moveTo(x, y - 34); ctx.lineTo(x, y - 12); ctx.moveTo(x, y + 12); ctx.lineTo(x, y + 34);
  ctx.stroke();
}
