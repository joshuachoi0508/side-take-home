const API_URL = 'https://api.simplyrets.com/properties';
const CACHE_KEY = 'simplyrets_listings';
const CACHE_TTL_MS = 1000 * 60 * 10; // 10 minutes
// We usually wouldn't hardcode credentials in client-side code
// but since this is a take-home assignment and the API is public, 
// we'll include them here for simplicity.
const AUTH_HEADER = `Basic ${btoa('simplyrets:simplyrets')}`;

async function fetchFromApi() {
  const res = await fetch(API_URL, {
    headers: {
      Authorization: AUTH_HEADER,
      Accept: 'application/json',
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch listings: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

function readCachedListings() {
  const raw = window.localStorage.getItem(CACHE_KEY);
  if (!raw) return null;

  try {
    const { expiresAt, data } = JSON.parse(raw);

    if (Date.now() > expiresAt) {
      window.localStorage.removeItem(CACHE_KEY);
      return null;
    }
    
    return data;
  } catch (error) {
    window.localStorage.removeItem(CACHE_KEY);
    console.warn('Invalid listings cache removed:', error);
    return null;
  }
}

function writeCachedListings(data) {
  window.localStorage.setItem(
    CACHE_KEY,
    JSON.stringify({
      expiresAt: Date.now() + CACHE_TTL_MS,
      data,
    })
  );
}

export async function fetchListings() {
  return fetchFromApi();
}

export async function getListingsWithCache() {
  if (typeof window === 'undefined') {
    return fetchFromApi();
  }

  const cached = readCachedListings();
  if (cached) {
    return cached;
  }

  const listings = await fetchFromApi();
  writeCachedListings(listings);
  return listings;
}