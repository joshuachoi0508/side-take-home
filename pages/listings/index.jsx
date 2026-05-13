import { useEffect, useState } from 'react';
import { getListingsWithCache } from '../../lib/simplyrets';
import './index.module.css';

const Listings = () => {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    const fetchListings = async () => {
      const data = await getListingsWithCache();
      setListings(data);
    };

    fetchListings();
  }, []);

  return (
    <div>
      <header>
        <h1>Property Listings</h1>
      </header>
      <ul>
        {listings.map((listing) => (
          <li key={listing.id}>city - {listing.address.city}</li>
        ))}
      </ul>
    </div>
  );
};

export default Listings;
