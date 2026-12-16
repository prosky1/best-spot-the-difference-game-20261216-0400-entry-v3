// Found-log: the last three discoveries as narrative case-note chips.
import { typeInfo } from './difference-types.js';
import { roundRect, circle, text } from './draw-primitives.js';
import { INK, PAPER } from './palette-bright-harbour.js';

export function drawFoundLog(ctx, state) {
  const y = 634;
  text(ctx, 'CASE NOTES', 20, y + 14, '900 17px system-ui, sans-serif', INK, 'left');
  const entries = state.log.slice(-3);
  if (!entries.length) {
    text(ctx, 'Nothing logged yet — your first find starts the story.', 150, y + 14, 'italic 700 16px Georgia, serif', '#64748b', 'left');
    return;
  }
  entries.forEach((entry, i) => {
    const x = 150 + i * 372, w = 360;
    const info = typeInfo(entry.type);
    roundRect(ctx, x, y - 6, w, 52, 14, PAPER);
    ctx.strokeStyle = info.colour; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(x, y - 6, w, 52, 14); ctx.stroke();
    circle(ctx, x + 26, y + 20, 16, '#16a34a');
    text(ctx, '✓', x + 26, y + 21, '900 18px system-ui, sans-serif', '#ffffff');
    text(ctx, `${entry.order}. ${entry.label}`, x + 50, y + 12, '900 16px system-ui, sans-serif', INK, 'left');
    text(ctx, entry.story, x + 50, y + 33, 'italic 700 14px Georgia, serif', '#64748b', 'left');
  });
}
