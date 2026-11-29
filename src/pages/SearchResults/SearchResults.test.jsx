import { screen } from '@testing-library/react';

import SearchResults from './SearchResults';
import cartReducer from '../../redux/cartSlice';
import compareReducer from '../../redux/compareSlice';
import wishlistReducer from '../../redux/wishlistSlice';
import { renderWithProviders } from '../../test/renderWithProviders';
import { waitForData } from '../../test/waitForData';
import api from '../../utils/api';

vi.mock('../../utils/api', () => ({ default: { get: vi.fn() } }));

const rogLaptop = {
  id: 'asus-rog-strix-g16',
  brand: 'ASUS',
  name: 'ASUS ROG Strix G16',
  price: 84999,
  oldPrice: null,
  images: [],
  rating: 4.5,
  reviewsCount: 12,
  stock: 4,
  valueScore: 85,
  tags: ['gaming'],
  specs: { cpu: 'AMD Ryzen 9 8940HX', ram: 16, storage: 512, gpu: 'NVIDIA GeForce RTX 5050' },
};

// json-server answers the laptops of the page and the number of all matches in a header.
async function renderSearch(route, { items, total }) {
  api.get.mockResolvedValue({ data: items, headers: { 'x-total-count': String(total) } });
  const view = renderWithProviders(<SearchResults />, {
    route,
    reducer: { cart: cartReducer, compare: compareReducer, wishlist: wishlistReducer },
  });
  await waitForData();
  return view;
}

it('searches for the query in the URL', async () => {
  await renderSearch('/search?q=rog', { items: [rogLaptop], total: 1 });

  expect(api.get).toHaveBeenCalledWith('/products', {
    params: expect.objectContaining({ q: 'rog' }),
  });
  expect(screen.getByRole('heading', { name: 'Results for “rog”' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'ASUS ROG Strix G16' })).toBeInTheDocument();
});

it('suggests popular searches when nothing matches', async () => {
  await renderSearch('/search?q=unknown-laptop', { items: [], total: 0 });

  expect(
    screen.getByRole('heading', { name: 'No results for “unknown-laptop”' }),
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'ROG' })).toHaveAttribute('href', '/search?q=ROG');
});

it('shows load more only while there are more laptops', async () => {
  const { unmount } = await renderSearch('/search?q=rog', { items: [rogLaptop], total: 2 });
  expect(screen.getByRole('button', { name: 'Load more laptops' })).toBeInTheDocument();
  unmount();

  await renderSearch('/search?q=rog', { items: [rogLaptop], total: 1 });
  expect(screen.queryByRole('button', { name: 'Load more laptops' })).not.toBeInTheDocument();
});
