/**
 * @param {{ geo?: { lat?: number, lng?: number } }} listing
 * @param {{ north: number, south: number, east: number, west: number }} box
 */
export function isListingInViewportBox(listing, box) {
  if (!box) return true;

  const lat = listing.geo?.lat;
  const lng = listing.geo?.lng;

  if (
    lat == null ||
    lng == null
  ) {
    return false;
  }

  if (lat > box.north || lat < box.south) return false;
  
  if (box.west <= box.east) {
    return lng >= box.west && lng <= box.east;
  }

  return lng >= box.west || lng <= box.east;
}

export function viewportBoxFromGoogleBounds(bounds) {
  if (!bounds) return null;

  const ne = bounds.getNorthEast();
  const sw = bounds.getSouthWest();

  return {
    north: ne.lat(),
    east: ne.lng(),
    south: sw.lat(),
    west: sw.lng(),
  };
}
