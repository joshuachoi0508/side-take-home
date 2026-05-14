/**
 * @jest-environment jsdom
 */
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { useListings } from '../hooks/useListings';

jest.mock('@react-google-maps/api', () => ({
  GoogleMap: ({ children, onLoad, onBoundsChanged }) => {
    React.useEffect(() => {
      const fakeMap = {
        getBounds: () => ({
          getNorthEast: () => ({ lat: () => 30, lng: () => -94 }),
          getSouthWest: () => ({ lat: () => 29, lng: () => -96 }),
        }),
      };
      onLoad?.(fakeMap);
      onBoundsChanged?.();
    }, [onLoad, onBoundsChanged]);
    return <div data-testid="google-map">{children}</div>;
  },
  Marker: () => null,
  useJsApiLoader: () => ({ isLoaded: true, loadError: undefined }),
}));

jest.mock('next/dynamic', () => {
  const ListingsMap = require('../components/listings/ListingsMap').default;
  const Listing = require('../components/listings/Listing').default;
  const sequence = [ListingsMap, Listing];
  let index = 0;
  return {
    __esModule: true,
    default: () => sequence[index++] ?? Listing,
  };
});

jest.mock('../hooks/useListings', () => ({
  useListings: jest.fn(),
}));

const mockListing = {
  mlsId: 'page-1',
  listingId: 'page-1',
  listPrice: 350000,
  listDate: '2021-06-01T00:00:00.000Z',
  photos: ['https://example.com/photo.jpg'],
  address: {
    streetNumberText: '10',
    streetName: 'Oak Ave',
    unit: null,
    city: 'Houston',
    state: 'TX',
  },
  property: {
    bedrooms: 3,
    bathsFull: 2,
    bathsHalf: 0,
    area: 1800,
  },
  geo: { lat: 29.77, lng: -95.38 },
};

describe('Listings page', () => {
  const originalGoogle = global.google;

  beforeEach(() => {
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = 'test-key';
    global.google = {
      maps: {
        event: {
          trigger: jest.fn(),
        },
      },
    };
  });

  afterEach(() => {
    global.google = originalGoogle;
  });

  it('renders listing rows when data is returned', async () => {
    useListings.mockReturnValue({
      data: [mockListing],
      isLoading: false,
      error: null,
    });

    const Listings = (await import('../pages/listings/index.jsx')).default;

    render(<Listings />);

    await waitFor(() => {
      expect(screen.getByRole('list')).toBeInTheDocument();
    });

    expect(screen.getByText(/\$350,000/)).toBeInTheDocument();
    expect(screen.getByText(/10 Oak Ave/)).toBeInTheDocument();
    expect(screen.getByTestId('google-map')).toBeInTheDocument();
  });
});
