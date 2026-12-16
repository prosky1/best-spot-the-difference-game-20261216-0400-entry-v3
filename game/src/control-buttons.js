// Bottom control row: every tool is a big labelled button.
import { roundRect, text } from './draw-primitives.js';
import { INK } from './palette-bright-harbour.js';
import { AUDIT_SUMMARY } from './fairness-audit.js';

export const CONTROLS = [
  { id: 'hint', label: '💡 HINT', key: 'H' },
  { id: 'blink', label: '👁 BLINK', key: 'B' },
  { id: 'loupe', label: '🔍 LOUPE', key: 'L' },
  { id: 'rush', label: '⚡ RUSH', key: 'U' },
  { id: 'daily', label: '📅 DAILY', key: 'D' },
  { id: 'restart', label: '↻ RESTART', key: 'R' },
  { id: 'next', label: 'NEXT ▶', key: 'N' },
];
export function drawControls(ctx, state) {
  const y = 700;
  state.buttons = [];
  CONTROLS.forEach((control, i) => {
    const x = 18 + i * 142, w = 132, h = 52;
    const active = (control.id === 'blink' && state.blink) || (control.id === 'loupe' && state.loupe)
      || (control.id === 'rush' && state.mode === 'rush');
    roundRect(ctx, x, y, w, h, 14, active ? '#17324f' : '#fffdf4');
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.stroke();
    text(ctx, control.label, x + w / 2, y + 22, '900 18px system-ui, sans-serif', active ? '#ffffff' : INK);
    text(ctx, `key ${control.key}`, x + w / 2, y + 41, '700 11px system-ui, sans-serif', active ? '#bae6fd' : '#94a3b8');
    state.buttons.push({ x, y, w, h, id: control.id });
  });
  text(ctx, AUDIT_SUMMARY, 1262, y + 74, '900 16px system-ui, sans-serif', '#0e8a7b', 'right');
  text(ctx, 'drag TIDE gauge · arrows + Enter mark · keys 1–6 accuse a keeper', 18, y + 74, '700 14px system-ui, sans-serif', '#64748b', 'left');
}
