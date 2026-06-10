import Listing from './components/Listing';
import etsyData from '../data/etsy.json';
import type { ListingItem } from './types';

function App() {
  const items: ListingItem[] = etsyData as ListingItem[];

  return <Listing items={items} />;
}

export default App;
