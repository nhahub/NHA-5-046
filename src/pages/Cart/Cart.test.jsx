import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Cart from './Cart';
import cartReducer, { addItem } from '../../redux/cartSlice';
import wishlistReducer from '../../redux/wishlistSlice';
import { renderWithProviders } from '../../test/renderWithProviders';
import { waitForData } from '../../test/waitForData';
import api from '../../utils/api';

vi.mock('../../utils/api', () => ({ default: { get: vi.fn() } }));

const mouse = {
  id: 'acc-mouse',
  kind: 'accessory',
  category: 'mouse',
  name: 'G305 mouse',
  brand: 'Logitech',
  price: 1290,
  stock: 30,
  fitsScreen: null,
};
const smallSleeve = { ...mouse, id: 'acc-sleeve-14', category: 'sleeve', name: 'Sleeve 14"' };
const laptop = {
  productId: 'asus-zenbook-14',
  kind: 'laptop',
  name: 'Zenbook 14 OLED',
  brand: 'ASUS',
  specsLine: 'Core Ultra 7 155H · 16GB · 512GB SSD · Intel Arc',
  screen: 16,
  basePrice: 10000,
  price: 10000,
  warrantyDelta: 0,
  options: { memory: '16 GB', storage: '512 GB', warranty: '1 year' },
  stock: 20,
};

async function renderCart(...items) {
  const view = renderWithProviders(<Cart />, {
    route: '/cart',
    reducer: { cart: cartReducer, wishlist: wishlistReducer },
    preloadedState: {
      cart: items.reduce((state, item) => cartReducer(state, addItem(item)), undefined) ?? {
        items: [],
        promoCode: null,
      },
    },
  });
  await waitForData();
  return view;
}
const summary = () => screen.getByRole('complementary', { name: 'Order summary' });

beforeEach(() => {
  api.get.mockResolvedValue({ data: [mouse, { ...smallSleeve, fitsScreen: 14.2 }] });
});

it('invites to shop when the cart is empty', async () => {
  await renderCart();

  expect(screen.getByRole('link', { name: 'Explore Products' })).toHaveAttribute(
    'href',
    '/products',
  );
});

it('shows the line as in Figma: chosen options, paid warranty, price of each', async () => {
  await renderCart({
    ...laptop,
    price: 10000 + 6000 + 2500,
    warrantyDelta: 2500,
    options: { memory: '32 GB', storage: '1 TB', warranty: '3 years' },
    quantity: 2,
  });

  expect(screen.getByText('Core Ultra 7 155H · 32GB · 1TB SSD · Intel Arc')).toBeInTheDocument();
  expect(screen.getByText('3 years (+2,500 EGP)')).toBeInTheDocument();
  expect(screen.getByText('18,500 each')).toBeInTheDocument();
  expect(within(summary()).getByText('32,000')).toBeInTheDocument();
  expect(within(summary()).getByText('5,000')).toBeInTheDocument();
});

it('updates the total and the delivery when the quantity changes', async () => {
  await renderCart(laptop);
  expect(summary()).toHaveTextContent('10,150 EGP');

  await userEvent.click(screen.getByRole('button', { name: 'Increase quantity' }));

  expect(summary()).toHaveTextContent('20,000 EGP');
  expect(within(summary()).getByText('Free')).toBeInTheDocument();
});

it('stops at five of the same laptop', async () => {
  await renderCart({ ...laptop, quantity: 5 });

  expect(screen.getByRole('button', { name: 'Increase quantity' })).toBeDisabled();
});

it('moves a laptop to the wishlist and removes a line', async () => {
  const { store } = await renderCart(laptop, { ...laptop, productId: 'other', name: 'Other' });

  await userEvent.click(screen.getByRole('button', { name: 'Move to wishlist: Zenbook 14 OLED' }));
  expect(store.getState().wishlist.items).toMatchObject([
    { productId: 'asus-zenbook-14', savedPrice: 10000 },
  ]);
  expect(screen.getByText('Zenbook 14 OLED moved to your wishlist')).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'Remove Other' }));
  expect(store.getState().cart.items).toEqual([]);
});

it('suggests accessories that fit the laptop and stops suggesting what was added', async () => {
  const { store } = await renderCart(laptop);
  // The 14" sleeve does not fit the 16" laptop.
  expect(screen.getByText('Fits 16" laptops')).toBeInTheDocument();
  expect(screen.queryByText('Sleeve 14"')).not.toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'Add G305 mouse to cart' }));

  expect(store.getState().cart.items[1]).toMatchObject({ kind: 'accessory', options: null });
  expect(screen.queryByRole('heading', { name: 'Complete the setup' })).not.toBeInTheDocument();
});

it('rejects an unknown promo code and applies WELCOME10', async () => {
  await renderCart(laptop);
  const field = screen.getByRole('textbox', { name: 'Promo code' });

  await userEvent.type(field, 'nope{Enter}');
  expect(field).toHaveAccessibleDescription('Invalid promo code. Please try again.');

  await userEvent.clear(field);
  await userEvent.type(field, 'welcome10{Enter}');
  expect(summary()).toHaveTextContent('−1,000');
});
