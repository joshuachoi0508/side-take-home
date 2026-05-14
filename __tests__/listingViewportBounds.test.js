import {
  isListingInViewportBox,
  viewportBoxFromGoogleBounds,
} from '../lib/listingViewportBounds';

describe('listingViewportBounds', () => {
  const houstonBox = { north: 30, south: 29, east: -94.5, west: -96 };

  describe('isListingInViewportBox', () => {
    it('returns true when box is null', () => {
      expect(
        isListingInViewportBox({ geo: { lat: 0, lng: 0 } }, null)
      ).toBe(true);
    });

    it('returns false when listing has no geo', () => {
      expect(isListingInViewportBox({}, houstonBox)).toBe(false);
    });

    it('returns true when coordinates lie inside the box', () => {
      expect(
        isListingInViewportBox({ geo: { lat: 29.77, lng: -95.38 } }, houstonBox)
      ).toBe(true);
    });

    it('returns false when lat is outside', () => {
      expect(
        isListingInViewportBox({ geo: { lat: 28.5, lng: -95.38 } }, houstonBox)
      ).toBe(false);
    });

    it('returns false when lng is outside', () => {
      expect(
        isListingInViewportBox({ geo: { lat: 29.77, lng: -93 } }, houstonBox)
      ).toBe(false);
    });
  });

  describe('viewportBoxFromGoogleBounds', () => {
    it('maps Google LatLngBounds to a plain box', () => {
      const bounds = {
        getNorthEast: () => ({ lat: () => 10, lng: () => 20 }),
        getSouthWest: () => ({ lat: () => 1, lng: () => 2 }),
      };
      expect(viewportBoxFromGoogleBounds(bounds)).toEqual({
        north: 10,
        east: 20,
        south: 1,
        west: 2,
      });
    });

    it('returns null for null bounds', () => {
      expect(viewportBoxFromGoogleBounds(null)).toBeNull();
    });
  });
});
