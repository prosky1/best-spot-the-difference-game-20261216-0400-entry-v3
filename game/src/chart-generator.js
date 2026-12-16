// Builds one chart: a harbour scene plus twelve registered differences.
// The guilty keeper's two signature kinds make up the majority of clues.
import { makeRandom, shuffled } from './seeded-random.js';
import { harbourForChart, tideForChart } from './harbour-catalog.js';
import { KEEPERS } from './keeper-suspects.js';
import { TYPE_KEYS, typeInfo } from './difference-types.js';
import { buildSceneObjects } from './scene-objects.js';

export const DIFFERENCES_PER_CHART = 13;

const STORY = {
  colour: 'Fresh paint, still tacky. Someone worked fast.',
  missing: 'Gone between tides. No splash, no witness.',
  moved: 'Drag marks in the harbour dust. Deliberate.',
  count: 'One became two. The ledger hates twins.',
  pattern: 'New stripes, ruler-straight. A careful hand.',
  size: 'Same thing, wrong size. The gauge never lies.',
};

export function generateChart(chartIndex, seedSalt = 0) {
  const seed = (1000003 * (chartIndex + 1) + seedSalt * 7919) >>> 0;
  const rand = makeRandom(seed);
  const harbour = harbourForChart(chartIndex);
  const keeper = KEEPERS[Math.floor(rand() * KEEPERS.length)];
  const objects = buildSceneObjects(rand, harbour);
  const chosen = shuffled(objects, rand).slice(0, DIFFERENCES_PER_CHART);
  const others = TYPE_KEYS.filter((t) => !keeper.signature.includes(t));
  const typePlan = [];
  for (let i = 0; i < 8; i++) typePlan.push(keeper.signature[i % 2]);
  for (let i = 0; i < DIFFERENCES_PER_CHART - 8; i++) typePlan.push(others[i % others.length]);
  const plan = shuffled(typePlan, rand);
  const differences = chosen.map((obj, i) => {
    const type = plan[i];
    return {
      id: i, objectId: obj.id, type, x: obj.x, y: obj.y,
      radius: 0.062, found: false,
      colourStep: 3, moveDx: obj.x < 0.5 ? 0.055 : -0.055,
      sizeFactor: i % 2 === 0 ? 1.5 : 0.62,
      lowWater: obj.y > 0.84,
      label: `The ${obj.name} ${typeInfo(type).verb}.`,
      story: STORY[type],
    };
  });
  return {
    index: chartIndex, seed, harbour, tideName: tideForChart(chartIndex),
    keeperId: keeper.id, objects, differences,
    title: `${harbour.name} — ${tideForChart(chartIndex)}`,
  };
}
export function differenceForObject(chart, objectId) {
  return chart.differences.find((d) => d.objectId === objectId) || null;
}
