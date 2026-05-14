/**
 * @jest-environment jsdom
 */
import { render, screen, fireEvent } from '@testing-library/react';
import Listing from '../components/listings/Listing';

const baseListing = {
  mlsId: 'fav-1',
  listingId: 'fav-1',
  listPrice: 100000,
  listDate: '2022-01-15T00:00:00.000Z',
  photos: ['https://example.com/p.jpg'],
  address: {
    streetNumberText: '1',
    streetName: 'Pine Rd',
    unit: null,
    city: 'Dallas',
    state: 'TX',
  },
  property: {
    bedrooms: 2,
    bathsFull: 1,
    bathsHalf: 0,
    area: 900,
  },
};

describe('Listing favorites', () => {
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

  it('toggles favorite state and updates the button label', () => {
    render(<Listing listing={baseListing} />);

    const saveBtn = screen.getByRole('button', {
      name: /save listing to favorites/i,
    });
    expect(saveBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(saveBtn);

    expect(
      screen.getByRole('button', { name: /remove listing from favorites/i })
    ).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(
      screen.getByRole('button', { name: /remove listing from favorites/i })
    );

    expect(
      screen.getByRole('button', { name: /save listing to favorites/i })
    ).toHaveAttribute('aria-pressed', 'false');
  });
});
