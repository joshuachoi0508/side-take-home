const API_URL = 'https://api.simplyrets.com/properties';
// We usually wouldn't hardcode credentials in client-side code
// but since this is a take-home assignment and the API is public,
// we'll include them here for simplicity.
const AUTH_HEADER = `Basic ${btoa('simplyrets:simplyrets')}`;

export async function fetchListings() {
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
