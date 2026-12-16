// Blink-compare flickers the right panel back to the left scene.
export function blinkShowsOriginal(state, nowSeconds) {
  if (!state.blink) return false;
  return Math.floor(nowSeconds * 2.4) % 2 === 0;
}
export function toggleBlink(state) {
  state.blink = !state.blink;
  return state.blink;
}
