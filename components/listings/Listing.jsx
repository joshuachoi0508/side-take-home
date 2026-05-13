import styles from './Listing.module.css';

const findBathroomCount = (fullBaths, halfBaths) => {
  return fullBaths + (0.5 * halfBaths);
}

const getListPriceString = (listPrice) => {
  if (listPrice == null || !Number.isFinite(Number(listPrice))) {
    return '—';
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Number(listPrice));
};

// e.g. "1839 Berkeley Way, Folsom, CA"
const getAddressString = (address) => {
  const street = `${address.streetNumberText} ${address.streetName}${
    address.unit ? ` #${address.unit}` : ''
  }`;
  return `${street}, ${address.city}, ${address.state}`;
};

// listDate ISO → "Listed: 12/13/20"
const getListedDateString = (listDate) => {
  const [y, m, d] = listDate.slice(0, 10).split('-');
  return `Listed: ${m.padStart(2, '0')}/${d.padStart(2, '0')}/${y.slice(-2)}`;
};

const Listing = ({ listing }) => {
  const addressLine = getAddressString(listing.address);

  return (
    <li className={styles.listing}>
      <div>
        <img 
          className={styles.listingImage}
          src={listing.photos?.[0]} 
          alt={addressLine || listing.address?.city || 'Listing'} 
        />
      </div>

      <p className={styles.propertyText}>
        {listing.property.bedrooms} BR | 
        {' '}
        {findBathroomCount(listing.property.bathsFull, listing.property.bathsHalf)} Bath | 
        {' '}
        {listing.property.area} Sq Ft
      </p>
      <p className={styles.priceText}>{getListPriceString(listing.listPrice)}</p>
      <p className={styles.addressText}>{getAddressString(listing.address)}</p>
      <p className={styles.dateText}>{getListedDateString(listing.listDate)}</p>
    </li>
  );
};

export default Listing;
