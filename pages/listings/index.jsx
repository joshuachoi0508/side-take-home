import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useListings } from '../../hooks/useListings';
import styles from './index.module.css';

const ListingsMap = dynamic(
  () => import('../../components/listings/ListingsMap'),
  {
    ssr: false,
    loading: () => (
      <div className={styles.mapPlaceholder} role="status">
        Loading map…
      </div>
    ),
  }
);

const Listing = dynamic(
  () => import('../../components/listings/Listing'),
  {
    ssr: false,
  }
);

const Listings = () => {
  const { data: listings = [], isLoading, error } = useListings();
  const [mobileMapOpen, setMobileMapOpen] = useState(false);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Property Listings</h1>
      </header>

      <div
        className={styles.main}
        data-map-open={mobileMapOpen ? 'true' : undefined}
      >
        <aside
          id="listings-map-panel"
          className={styles.mapPanel}
          aria-label="Map"
        >
          <div className={styles.mapInner}>
            <ListingsMap listings={listings} />
          </div>
        </aside>

        <div className={styles.listPanel}>
          {isLoading && <div>Loading...</div>}
          {error && <div>Error: {error.message}</div>}
          
          {!isLoading && !error && (
            <ul className={styles.propertyListings}>
              {listings.map((listing) => (
                <Listing
                  key={String(listing.mlsId ?? listing.listingId)}
                  listing={listing}
                />
              ))}
            </ul>
          )}
        </div>
      </div>

      <button
        type="button"
        className={styles.mapToggleFab}
        onClick={() => setMobileMapOpen((open) => !open)}
        aria-expanded={mobileMapOpen}
        aria-controls="listings-map-panel"
      >
        {mobileMapOpen ? 'LIST VIEW' : 'MAP VIEW'}
      </button>
    </div>
  );
};

export default Listings;
