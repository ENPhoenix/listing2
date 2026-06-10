import type { ListingItem, ListingProps } from '../types';

const MAX_TITLE_LENGTH = 50;

function truncateTitle(title: string): string {
  if (title.length <= MAX_TITLE_LENGTH) {
    return title;
  }

  return `${title.slice(0, MAX_TITLE_LENGTH)}…`;
}

function formatPrice(currencyCode: string, price: string): string {
  switch (currencyCode) {
    case 'USD':
      return `$${price}`;
    case 'EUR':
      return `€${price}`;
    case 'GBP':
      return `£${price}`;
    default:
      return `${currencyCode} ${price}`;
  }
}

function getStockClass(quantity: number): 'stock-low' | 'stock-medium' | 'stock-high' {
  if (quantity <= 10) {
    return 'stock-low';
  }

  if (quantity <= 20) {
    return 'stock-medium';
  }

  return 'stock-high';
}

function isListingItem(item: ListingItem | null | undefined): item is ListingItem {
  return Boolean(
    item &&
      typeof item.listing_id === 'number' &&
      typeof item.url === 'string' &&
      typeof item.title === 'string' &&
      typeof item.currency_code === 'string' &&
      typeof item.price === 'string' &&
      typeof item.quantity === 'number',
  );
}

export default function Listing({ items = [] }: ListingProps) {
  const validItems = items.filter((item) => isListingItem(item));

  return (
    <div className="container">
      <div className="product-grid">
        {validItems.map((item) => (
          <div className="product-card" key={item.listing_id}>
            <a href={item.url} target="_blank" rel="noreferrer">
<img
src={item.MainImage?.url_570xN ?? '/assets/plug.jpg'}
                alt={truncateTitle(item.title)}
                className="product-image"
              />
            </a>
            <div className="product-info">
              <h3 className="product-title">{truncateTitle(item.title)}</h3>
              <div className="price-container">
                <div className="product-price">{formatPrice(item.currency_code, item.price)}</div>
                <span className={`stock-badge ${getStockClass(item.quantity)}`}>
                  {item.quantity} left
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
