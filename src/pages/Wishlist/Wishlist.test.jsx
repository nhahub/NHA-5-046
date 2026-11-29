import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Wishlist from './Wishlist';
import authReducer from '../../redux/authSlice';
import cartReducer from '../../redux/cartSlice';
import compareReducer from '../../redux/compareSlice';
import wishlistReducer from '../../redux/wishlistSlice';
import { renderWithProviders } from '../../test/renderWithProviders';
import { waitForData } from '../../test/waitForData';
import api from '../../utils/api';

vi.mock('../../utils/api', () => ({ default: { get: vi.fn() } }));

const product = (id, price) => ({
  id,
  name: id,
  brand: 'ASUS',
  price,
  oldPrice: null,
  images: [],
  rating: 4.4,
  reviewsCount: 5,
  stock: 10,
  valueScore: 86,
  specs: { cpu: 'Intel Core Ultra 7 255H', ram: 16, storage: 512, gpu: 'Intel Arc' },
});
const saved = (productId, savedPrice) => ({
  productId,
  savedPrice,
  savedAt: '2026-11-08T10:00:00Z',
  priceAlert: false,
});

async function renderWishlist(items, products) {
  api.get.mockReset();
  api.get.mockResolvedValue({ data: products });
  const view = renderWithProviders(<Wishlist />, {
    route: '/wishlist',
    reducer: {
      auth: authReducer,
      cart: cartReducer,
      compare: compareReducer,
      wishlist: wishlistReducer,
    },
    preloadedState: { wishlist: { items } },
  });
  await waitForData();
  return view;
}

it('does not ask the server when nothing is saved', async () => {
  await renderWishlist([], undefined);

  expect(api.get).not.toHaveBeenCalled();
  expect(screen.getByRole('link', { name: 'Browse laptops' })).toBeInTheDocument();
});

it('shows the price drop only when the price is lower than the saved one', async () => {
  await renderWishlist(
    [saved('Zenbook', 80000), saved('Legion', 50000)],
    [product('Legion', 52000), product('Zenbook', 76999)],
  );

  expect(screen.getAllByText(/dropped/)).toHaveLength(1);
  expect(screen.getByText('Price dropped 3,001 EGP')).toBeInTheDocument();
});

it('turns the price alert on and off', async () => {
  const { store } = await renderWishlist([saved('Zenbook', 80000)], [product('Zenbook', 76999)]);
  const alert = screen.getByRole('switch', { name: 'Price alert' });

  await userEvent.click(alert);
  expect(store.getState().wishlist.items[0].priceAlert).toBe(true);
  await userEvent.click(alert);
  expect(store.getState().wishlist.items[0].priceAlert).toBe(false);
});

it('removes a laptop at once', async () => {
  await renderWishlist([saved('Zenbook', 80000)], [product('Zenbook', 76999)]);

  await userEvent.click(screen.getByRole('button', { name: 'Save to wishlist' }));

  expect(screen.queryByRole('article')).not.toBeInTheDocument();
});
