/**
 * Compact list price for map pins, e.g. 199000 → "199K", 1200000 → "1.2M".
 */
export function formatListPriceShort(listPrice) {
  const n = Number(listPrice);
  if (!Number.isFinite(n) || n <= 0) {
    return '';
  }

  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    const s = m >= 10 ? m.toFixed(0) : m.toFixed(1);
    return `${s.replace(/\.0$/, '')}M`;
  }

  if (n >= 1000) {
    const k = n / 1000;
    const s = k >= 100 ? k.toFixed(0) : k.toFixed(1);
    return `${s.replace(/\.0$/, '')}K`;
  }

  return String(n);
}
