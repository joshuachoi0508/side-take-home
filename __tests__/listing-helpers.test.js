import {
  findBathroomCount,
  getListPriceString,
  getAddressString,
  getListedDateString,
} from '../components/listings/Listing';

describe('Listing helper functions', () => {
  describe('findBathroomCount', () => {
    it('adds full baths and half baths as 0.5 each', () => {
      expect(findBathroomCount(2, 1)).toBe(2.5);
      expect(findBathroomCount(0, 2)).toBe(1);
    });
  });

  describe('getListPriceString', () => {
    it('formats USD with no cents', () => {
      expect(getListPriceString(450000)).toBe('$450,000');
    });

    it('returns em dash for null or non-finite values', () => {
      expect(getListPriceString(null)).toBe('—');
      expect(getListPriceString(undefined)).toBe('—');
      expect(getListPriceString(NaN)).toBe('—');
    });
  });

  describe('getAddressString', () => {
    it('builds street, city, state without unit', () => {
      expect(
        getAddressString({
          streetNumberText: '1839',
          streetName: 'Berkeley Way',
          unit: null,
          city: 'Folsom',
          state: 'CA',
        })
      ).toBe('1839 Berkeley Way, Folsom, CA');
    });

    it('includes unit when present', () => {
      expect(
        getAddressString({
          streetNumberText: '100',
          streetName: 'Main St',
          unit: '2B',
          city: 'Austin',
          state: 'TX',
        })
      ).toBe('100 Main St #2B, Austin, TX');
    });
  });

  describe('getListedDateString', () => {
    it('formats ISO date as Listed: MM/DD/YY', () => {
      expect(getListedDateString('2020-12-13T00:00:00.000Z')).toBe(
        'Listed: 12/13/20'
      );
    });
  });
});
