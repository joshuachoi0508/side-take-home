const STORAGE_KEY = 'simplyrets_favorite_mls_ids';

export function readFavoriteMlsIds() {
  if (typeof window === 'undefined') return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function writeFavoriteMlsIds(ids) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

/** Returns true if `mlsId` is favorited after the toggle. */
export function toggleFavoriteMlsId(mlsId) {
  const id = String(mlsId);
  const set = new Set(readFavoriteMlsIds());

  if (set.has(id)) {
    set.delete(id);
  } else {
    set.add(id);
  }
  
  const next = [...set];
  writeFavoriteMlsIds(next);
  return set.has(id);
}

export function isFavoriteMlsId(mlsId) {
  return readFavoriteMlsIds().includes(String(mlsId));
}
