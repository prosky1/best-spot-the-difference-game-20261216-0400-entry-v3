// The harbour cast: fixed readable slots, seeded colour and size variety.
const SLOTS = [
  ['sun', 0.11, 0.13, 1.15, 'sun'], ['cloud', 0.36, 0.11, 1.1, 'cloud'],
  ['cloud', 0.66, 0.15, 0.95, 'cloud'], ['gull', 0.52, 0.25, 1.0, 'gull'],
  ['gull', 0.86, 0.09, 0.9, 'gull'], ['flag', 0.24, 0.27, 1.0, 'flag'],
  ['lighthouse', 0.09, 0.47, 1.15, 'lighthouse'], ['house', 0.27, 0.52, 1.05, 'roof'],
  ['house', 0.45, 0.50, 0.95, 'roof'], ['crane', 0.64, 0.45, 1.1, 'crane'],
  ['house', 0.82, 0.52, 1.0, 'roof'], ['tree', 0.94, 0.55, 0.95, 'tree'],
  ['lamp', 0.35, 0.64, 0.9, 'lamp'], ['lamp', 0.73, 0.64, 0.9, 'lamp'],
  ['awning', 0.56, 0.60, 1.0, 'awning'], ['boat', 0.19, 0.79, 1.15, 'sailboat'],
  ['boat', 0.49, 0.85, 1.05, 'sailboat'], ['boat', 0.79, 0.77, 1.1, 'sailboat'],
  ['buoy', 0.33, 0.92, 0.95, 'buoy'], ['buoy', 0.64, 0.92, 0.95, 'buoy'],
  ['barrel', 0.91, 0.87, 0.95, 'barrel'], ['crate', 0.06, 0.89, 0.95, 'crate'],
  ['wheel', 0.90, 0.68, 0.9, 'ship wheel'], ['kite', 0.76, 0.28, 0.95, 'kite'],
  ['anchor', 0.40, 0.72, 0.9, 'anchor sign'], ['lifeRing', 0.16, 0.64, 0.9, 'life ring'],
];
export function buildSceneObjects(rand, harbour) {
  return SLOTS.map(([kind, x, y, scale, name], i) => ({
    id: i, kind, name,
    x: x + (rand() - 0.5) * 0.012,
    y: y + (rand() - 0.5) * 0.012,
    scale: scale * (0.94 + rand() * 0.12),
    colourIndex: Math.floor(rand() * 8),
    flip: rand() > 0.5 ? 1 : -1,
    harbourRoof: harbour.roof, harbourHull: harbour.hull, harbourAccent: harbour.accent,
  }));
}
export const OBJECT_COUNT = SLOTS.length;
