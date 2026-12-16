// Fixed logical stage: every screenshot and every click uses these coordinates.
export const STAGE = { width: 1280, height: 800 };
export const PANEL = { y: 76, height: 482, width: 590, leftX: 18, rightX: 672 };
export const GAUGE = { x: 616, y: 76, width: 48, height: 482 };
export const STRIP = { deductionY: 566, logY: 640, controlsY: 706 };
export const HIT_RADIUS = 0.055;
export function panelRect(side) {
  return { x: side === 'left' ? PANEL.leftX : PANEL.rightX, y: PANEL.y, w: PANEL.width, h: PANEL.height };
}
export function toPanelPoint(rect, nx, ny) { return { x: rect.x + nx * rect.w, y: rect.y + ny * rect.h }; }
