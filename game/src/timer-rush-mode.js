// Clock: count-up in normal play, countdown in rush mode.
export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
export function tickTimer(state, dt) {
  if (state.phase !== 'playing' || state.paused) return null;
  state.elapsed += dt;
  if (state.mode === 'rush') {
    state.rushLeft -= dt;
    if (state.rushLeft <= 0) { state.rushLeft = 0; return 'timeout'; }
  }
  return null;
}
export function clockLabel(state) {
  return state.mode === 'rush' ? `⏱ ${formatClock(state.rushLeft)}` : `⏱ ${formatClock(state.elapsed)}`;
}
