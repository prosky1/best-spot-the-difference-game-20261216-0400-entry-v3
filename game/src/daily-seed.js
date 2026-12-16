// Daily chart: the same harbour for everyone on the same calendar day.
import { hashText } from './seeded-random.js';

export function dailySeed(date = new Date()) {
  const key = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  return hashText(`tide-ledger-${key}`) % 100000;
}
export function dailyChartIndex(date = new Date()) { return dailySeed(date) % 36; }
export function dailyLabel(date = new Date()) {
  return `Daily ${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
