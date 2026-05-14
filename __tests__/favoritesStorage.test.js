import {
  readFavoriteMlsIds,
  writeFavoriteMlsIds,
  toggleFavoriteMlsId,
  isFavoriteMlsId,
} from '../lib/favoritesStorage';

describe('favoritesStorage', () => {
  const store = {};

  beforeEach(() => {
    Object.keys(store).forEach((k) => delete store[k]);
    window.localStorage.getItem = jest.fn((key) =>
      Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null
    );
    window.localStorage.setItem = jest.fn((key, value) => {
      store[key] = String(value);
    });
    window.localStorage.removeItem = jest.fn((key) => {
      delete store[key];
    });
  });

  it('toggleFavoriteMlsId adds then removes an id', () => {
    expect(isFavoriteMlsId('mls-1')).toBe(false);

    expect(toggleFavoriteMlsId('mls-1')).toBe(true);
    expect(isFavoriteMlsId('mls-1')).toBe(true);
    expect(readFavoriteMlsIds()).toEqual(['mls-1']);

    expect(toggleFavoriteMlsId('mls-1')).toBe(false);
    expect(isFavoriteMlsId('mls-1')).toBe(false);
    expect(readFavoriteMlsIds()).toEqual([]);
  });

  it('writeFavoriteMlsIds persists readable state', () => {
    writeFavoriteMlsIds(['a', 'b']);
    expect(readFavoriteMlsIds()).toEqual(['a', 'b']);
  });
});
