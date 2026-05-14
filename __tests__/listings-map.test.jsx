/**
 * @jest-environment jsdom
 */
import { render, screen } from '@testing-library/react';
import * as GoogleMaps from '@react-google-maps/api';
import ListingsMap from '../components/listings/ListingsMap';

jest.mock('@react-google-maps/api', () => {
  const React = require('react');
  return {
    __esModule: true,
    GoogleMap: ({ children }) =>
      React.createElement('div', { 'data-testid': 'google-map' }, children),
    Marker: jest.fn((props) =>
      React.createElement('div', {
        'data-testid': 'map-marker',
        'data-label-text': props.label?.text ?? '',
        'data-title': props.title ?? '',
      })
    ),
    useJsApiLoader: () => ({ isLoaded: true, loadError: undefined }),
  };
});

const listingWithGeo = {
  mlsId: 'map-1',
  listingId: 'map-1',
  listPrice: 199000,
  geo: { lat: 29.76, lng: -95.37 },
};

describe('ListingsMap', () => {
  const originalKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  beforeEach(() => {
    GoogleMaps.Marker.mockClear();
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = 'test-key';
  });

  afterEach(() => {
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = originalKey;
  });

  it('loads the map shell when the JS API loader reports ready', () => {
    render(<ListingsMap listings={[]} />);

    expect(screen.getByTestId('google-map')).toBeInTheDocument();
  });

  it('passes a short price label to markers when geo and price exist', () => {
    render(<ListingsMap listings={[listingWithGeo]} />);

    expect(GoogleMaps.Marker).toHaveBeenCalled();
    const markerProps = GoogleMaps.Marker.mock.calls.find(
      (call) => call[0]?.position?.lat === listingWithGeo.geo.lat
    )?.[0];
    expect(markerProps?.label?.text).toBe('199K');
    expect(markerProps?.title).toContain('199,000');
  });
});
