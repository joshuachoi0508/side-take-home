import { memo, useCallback, useEffect, useMemo, useRef } from 'react';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';
import { formatListPriceShort } from '../../lib/formatListPriceShort';
import { viewportBoxFromGoogleBounds } from '../../lib/listingViewportBounds';

const mapContainerStyle = {
  width: '100%',
  height: '100%',
};

const defaultCenter = { lat: 29.76, lng: -95.37 };

const defaultOptions = {
  mapTypeControl: false,
  streetViewControl: false,
  fullscreenControl: false,
};

const mapSlotPlaceholderStyle = {
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 16,
  textAlign: 'center',
  color: '#373342',
  fontSize: 14,
};

function MapSlotPlaceholder({ children }) {
  return (
    <div style={mapSlotPlaceholderStyle} role="status">
      {children}
    </div>
  );
}

function getFirstListingCenter(listings) {
  const first = listings.find(
    (l) =>
      l?.geo &&
      typeof l.geo.lat === 'number' &&
      typeof l.geo.lng === 'number' &&
      Number.isFinite(l.geo.lat) &&
      Number.isFinite(l.geo.lng)
  );
  if (first) {
    return { lat: first.geo.lat, lng: first.geo.lng };
  }
  return null;
}

export default function ListingsMap(props) {
  if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
    return (
      <MapSlotPlaceholder>
        Set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in .env.local (see .env.example) to load
        the map.
      </MapSlotPlaceholder>
    );
  }

  return <ListingsMapWithGoogle {...props} />;
}

const ListingsMapWithGoogle = memo(function ListingsMapWithGoogle({
  listings = [],
  onViewportBoundsChange,
  mapPanelVisible = true,
}) {
  const mapRef = useRef(null);
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
  });

  const publishBounds = useCallback(() => {
    if (!mapPanelVisible || !onViewportBoundsChange) return;

    const map = mapRef.current;
    const bounds = map?.getBounds?.();
    const box = viewportBoxFromGoogleBounds(bounds);

    if (box) onViewportBoundsChange(box);
  }, [mapPanelVisible, onViewportBoundsChange]);

  const mapCenter = useMemo(
    () => getFirstListingCenter(listings) ?? defaultCenter,
    [listings]
  );

  useEffect(() => {
    if (!mapPanelVisible || !mapRef.current || !window.google?.maps?.event) {
      return undefined;
    }

    const map = mapRef.current;
    const id = window.requestAnimationFrame(() => {
      window.google.maps.event.trigger(map, 'resize');
      publishBounds();
    });
    
    return () => window.cancelAnimationFrame(id);
  }, [mapPanelVisible, publishBounds]);

  if (loadError) {
    return <MapSlotPlaceholder>Unable to load map.</MapSlotPlaceholder>;
  }

  if (!isLoaded) {
    return <MapSlotPlaceholder>Loading map…</MapSlotPlaceholder>;
  }

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={mapCenter}
      zoom={12}
      options={defaultOptions}
      onLoad={(map) => {
        mapRef.current = map;
        publishBounds();
      }}
      onBoundsChanged={publishBounds}
    >
      {listings.map((listing) => {
        const lat = listing.geo?.lat;
        const lng = listing.geo?.lng;
        if (
          lat == null ||
          lng == null ||
          !Number.isFinite(lat) ||
          !Number.isFinite(lng)
        ) {
          return null;
        }
        const labelText = formatListPriceShort(listing.listPrice);
        return (
          <Marker
            key={String(listing.mlsId ?? listing.listingId)}
            position={{ lat, lng }}
            title={labelText ? `$${listing.listPrice?.toLocaleString?.('en-US')}` : undefined}
            label={
              labelText
                ? {
                    text: labelText,
                    color: '#2D2D2D',
                    fontSize: '12px',
                    fontWeight: '700',
                  }
                : undefined
            }
          />
        );
      })}
    </GoogleMap>
  );
});
