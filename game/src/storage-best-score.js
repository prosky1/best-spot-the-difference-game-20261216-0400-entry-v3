// Best score persists locally; storage failure never breaks play.
const KEY = 'tide-ledger-ii-best';
export function loadBest() {
  try { return Number(localStorage.getItem(KEY)) || 0; } catch { return 0; }
}
export function saveBest(score) {
  try {
    const best = Math.max(loadBest(), score);
    localStorage.setItem(KEY, String(best));
    return best;
  } catch { return score; }
}
