// Clicking either twin marks a difference; high tide hides low clues.
import { HIT_RADIUS, panelRect } from './config-layout.js';
import { say } from './game-state.js';
import { awardFind, penaliseMiss } from './scoring-hearts.js';
import { checkWin, loseChart } from './level-progression.js';
import { burst } from './particles-confetti.js';
import { saveBest } from './storage-best-score.js';

export function markAt(state, side, nx, ny, audio) {
  if (state.phase !== 'playing' || state.paused) return 'ignored';
  const rect = panelRect(side);
  const px = rect.x + nx * rect.w, py = rect.y + ny * rect.h;
  let best = null, bestDist = Infinity;
  for (const diff of state.chart.differences) {
    if (diff.found) continue;
    const dist = Math.hypot(diff.x - nx, (diff.y - ny) * 1.22);
    if (dist < bestDist) { bestDist = dist; best = diff; }
  }
  if (best && bestDist <= HIT_RADIUS + 0.02) {
    if (best.lowWater && state.tide > 0.62) {
      say(state, '🌊 That clue is under high water — drag the TIDE gauge down!', 4);
      if (audio) audio.hint();
      return 'submerged';
    }
    best.found = true;
    const order = state.foundOrder.length + 1;
    state.foundOrder.push(best.id);
    state.log.push({ order, type: best.type, label: best.label, story: best.story });
    const gained = awardFind(state);
    say(state, `✓ #${order} ${best.label} +${gained}`, 3.5);
    burst(state, px, py, 20);
    if (audio) audio.find();
    if (checkWin(state, audio)) { state.best = saveBest(state.score); burst(state, 640, 300, 90); }
    return 'found';
  }
  state.misses.push({ x: px, y: py, born: state.elapsed });
  const dead = penaliseMiss(state);
  say(state, dead ? 'No hearts left!' : `✗ Nothing changed there. ${state.hearts} ♥ left.`, 3);
  if (audio) audio.miss();
  if (dead) { loseChart(state, 'Out of hearts.', audio); state.best = saveBest(state.score); }
  return 'miss';
}
export function forceFind(state, diff) {
  if (diff.found) return;
  diff.found = true;
  const order = state.foundOrder.length + 1;
  state.foundOrder.push(diff.id);
  state.log.push({ order, type: diff.type, label: diff.label, story: diff.story });
  state.score += 100;
}
