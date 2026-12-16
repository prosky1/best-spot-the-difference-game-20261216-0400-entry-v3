// Bright cream daylight palette: the cover must read at thumbnail size.
export const INK = '#17324f';
export const CREAM = '#fff6df';
export const PAPER = '#fffdf4';
export const CORAL = '#e8483f';
export const TEAL = '#0e8a7b';
export const SKY_TOP = '#8fd8f2';
export const SKY_LOW = '#e8fbff';
export const SEA_TOP = '#35b6c9';
export const SEA_LOW = '#147d9e';
export const SAND = '#f6d98b';
export const OBJECT_COLOURS = ['#e8483f', '#f59e0b', '#0e8a7b', '#2563eb', '#db2777', '#65a30d', '#ea580c', '#0891b2'];
export function colourAt(index) { return OBJECT_COLOURS[Math.abs(index) % OBJECT_COLOURS.length]; }
export function shiftedColour(index, step) { return colourAt(index + step); }
