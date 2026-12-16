// Six difference kinds, each with its own marker shape and colour.
export const DIFFERENCE_TYPES = {
  colour:  { label: 'COLOUR',  shape: 'circle',   colour: '#e8483f', verb: 'was repainted' },
  missing: { label: 'MISSING', shape: 'triangle', colour: '#ea580c', verb: 'vanished' },
  moved:   { label: 'MOVED',   shape: 'square',   colour: '#2563eb', verb: 'slid sideways' },
  count:   { label: 'EXTRA',   shape: 'diamond',  colour: '#9333ea', verb: 'gained a twin' },
  pattern: { label: 'PATTERN', shape: 'pentagon', colour: '#0e8a7b', verb: 'grew stripes' },
  size:    { label: 'SIZE',    shape: 'hexagon',  colour: '#db2777', verb: 'changed size' },
};
export const TYPE_KEYS = Object.keys(DIFFERENCE_TYPES);
export function typeInfo(key) { return DIFFERENCE_TYPES[key]; }
