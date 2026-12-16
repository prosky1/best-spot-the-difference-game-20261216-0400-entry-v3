// Scoring: fast finds pay more; misses cost a heart and points.
export function awardFind(state) {
  const speedBonus = state.mode === 'rush' ? 40 : 15;
  const gained = 100 + speedBonus;
  state.score += gained;
  return gained;
}
export function penaliseMiss(state) {
  state.mistakes += 1;
  state.hearts -= 1;
  state.score = Math.max(0, state.score - 35);
  if (state.mode === 'rush') state.rushLeft = Math.max(0, state.rushLeft - 5);
  return state.hearts <= 0;
}
export function heartsText(state) { return '♥'.repeat(Math.max(0, state.hearts)) + '♡'.repeat(Math.max(0, 5 - state.hearts)); }
