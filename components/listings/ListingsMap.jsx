import { GoogleMap, useJsApiLoader } from '@react-google-maps/api';

const mapContainerStyle = {
  width: '100%',
  height: '100%',
};

// Houston for now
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

export default function ListingsMap() {
  if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
    return (
      <MapSlotPlaceholder>
        Set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in .env.local (see .env.example) to load
        the map.
      </MapSlotPlaceholder>
    );
  }

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
  });

  if (loadError) {
    return <MapSlotPlaceholder>Unable to load map.</MapSlotPlaceholder>;
  }

  if (!isLoaded) {
    return <MapSlotPlaceholder>Loading map…</MapSlotPlaceholder>;
  }

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={defaultCenter}
      zoom={11}
      options={defaultOptions}
    />
  );
}
