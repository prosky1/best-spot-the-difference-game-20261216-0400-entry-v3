// Deduction strip: leading clue kinds plus six clickable keepers.
import { KEEPERS, signatureText } from './keeper-suspects.js';
import { leadingClues } from './accuse-keeper.js';
import { roundRect, circle, text } from './draw-primitives.js';
import { INK, PAPER } from './palette-bright-harbour.js';

export function drawDeductionStrip(ctx, state) {
  const y = 566;
  const clues = leadingClues(state);
  const clueText = clues.length ? `Most clues so far: ${clues.join(' + ')}` : 'Find clues, read their shapes, then accuse';
  text(ctx, 'WHO CHANGED THE HARBOUR?', 20, y + 16, '900 21px system-ui, sans-serif', INK, 'left');
  text(ctx, clueText, 20, y + 42, '700 16px system-ui, sans-serif', '#475569', 'left');
  state.suspectRects = [];
  const startX = 356, w = 148, gap = 8;
  KEEPERS.forEach((keeper, i) => {
    const x = startX + i * (w + gap);
    const accused = state.accusedId === keeper.id;
    const fill = accused ? (state.accuseResult === 'correct' ? '#bbf7d0' : '#fecaca') : PAPER;
    roundRect(ctx, x, y, w, 58, 14, fill);
    ctx.strokeStyle = accused ? (state.accuseResult === 'correct' ? '#16a34a' : '#e8483f') : INK;
    ctx.lineWidth = accused ? 4 : 2.5;
    ctx.beginPath(); ctx.roundRect(x, y, w, 58, 14); ctx.stroke();
    circle(ctx, x + 24, y + 24, 15, keeper.hat);
    text(ctx, keeper.name.split(' ')[0][0], x + 24, y + 25, '900 16px system-ui, sans-serif', '#ffffff');
    text(ctx, keeper.name, x + 46, y + 20, '900 16px system-ui, sans-serif', INK, 'left');
    text(ctx, signatureText(keeper).replace(/ \+ /g, '+'), x + 46, y + 42, '800 10.5px system-ui, sans-serif', '#64748b', 'left');
    if (accused) text(ctx, state.accuseResult === 'correct' ? '✓' : '✗', x + w - 14, y + 42, '900 18px system-ui, sans-serif', state.accuseResult === 'correct' ? '#16a34a' : '#e8483f');
    state.suspectRects.push({ x, y, w, h: 58, keeperId: keeper.id });
  });
}
