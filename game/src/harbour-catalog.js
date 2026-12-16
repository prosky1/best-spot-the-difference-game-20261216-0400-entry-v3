// Twelve harbours, three tides each: the 36-chart campaign spine.
export const HARBOURS = [
  { name: 'Coral Quay', roof: '#e8483f', hull: '#2563eb', accent: '#f59e0b' },
  { name: 'Lantern Bay', roof: '#0e8a7b', hull: '#e8483f', accent: '#facc15' },
  { name: 'Gullmarket', roof: '#ea580c', hull: '#0e8a7b', accent: '#38bdf8' },
  { name: 'Salt Steps', roof: '#2563eb', hull: '#f59e0b', accent: '#e8483f' },
  { name: 'Amber Dock', roof: '#db2777', hull: '#0891b2', accent: '#a3e635' },
  { name: 'Mackerel Row', roof: '#65a30d', hull: '#db2777', accent: '#fbbf24' },
  { name: 'Bellwater', roof: '#0891b2', hull: '#ea580c', accent: '#f472b6' },
  { name: 'Canvas Cove', roof: '#f59e0b', hull: '#65a30d', accent: '#2563eb' },
  { name: 'Tidebell', roof: '#0f766e', hull: '#f43f5e', accent: '#fde047' },
  { name: 'Net Loft', roof: '#b45309', hull: '#0369a1', accent: '#34d399' },
  { name: 'Pearl Steps', roof: '#be185d', hull: '#15803d', accent: '#fbbf24' },
  { name: 'Harbour Nine', roof: '#1d4ed8', hull: '#dc2626', accent: '#facc15' },
];
export const TIDES = ['Low Water', 'Turning Tide', 'High Water'];
export const CHART_COUNT = HARBOURS.length * TIDES.length;
export function harbourForChart(index) { return HARBOURS[Math.floor(index / TIDES.length) % HARBOURS.length]; }
export function tideForChart(index) { return TIDES[index % TIDES.length]; }
