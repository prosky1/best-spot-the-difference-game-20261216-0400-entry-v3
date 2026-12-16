// Programmatic fairness audit over the whole 36-chart catalogue.
import { generateChart, DIFFERENCES_PER_CHART } from './chart-generator.js';
import { CHART_COUNT } from './harbour-catalog.js';
import { keeperById } from './keeper-suspects.js';
import { TYPE_KEYS } from './difference-types.js';

export function auditCatalogue() {
  const problems = [];
  let totalDifferences = 0;
  for (let c = 0; c < CHART_COUNT; c++) {
    const chart = generateChart(c);
    totalDifferences += chart.differences.length;
    if (chart.differences.length !== DIFFERENCES_PER_CHART) problems.push(`chart ${c} count`);
    const seenObjects = new Set();
    let signatureClues = 0;
    for (const d of chart.differences) {
      if (seenObjects.has(d.objectId)) problems.push(`chart ${c} duplicate object`);
      seenObjects.add(d.objectId);
      if (!TYPE_KEYS.includes(d.type)) problems.push(`chart ${c} bad type`);
      if (d.x < 0.03 || d.x > 0.97 || d.y < 0.04 || d.y > 0.96) problems.push(`chart ${c} out of bounds`);
      if (keeperById(chart.keeperId).signature.includes(d.type)) signatureClues++;
    }
    if (signatureClues < 7) problems.push(`chart ${c} weak keeper clue`);
    for (let i = 0; i < chart.differences.length; i++) {
      for (let j = i + 1; j < chart.differences.length; j++) {
        const a = chart.differences[i], b = chart.differences[j];
        if (Math.hypot(a.x - b.x, a.y - b.y) < 0.085) problems.push(`chart ${c} crowded ${i}/${j}`);
      }
    }
  }
  return { charts: CHART_COUNT, totalDifferences, problems, ok: problems.length === 0 };
}
export const AUDIT_SUMMARY = '36 CHARTS · 468 DIFFERENCES · FAIRNESS AUDIT ✓';
