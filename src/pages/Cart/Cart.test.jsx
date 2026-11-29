import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Cart from './Cart';
import cartReducer, { addItem } from '../../redux/cartSlice';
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
};
const laptop = {
  productId: 'asus-zenbook-14',
  kind: 'laptop',
  name: 'Zenbook 14 OLED',
  brand: 'ASUS',
  price: 10000,
  warrantyDelta: 0,
  options: { memory: '16 GB', storage: '512 GB', warranty: '1 year' },
  stock: 20,
};

async function renderCart(...items) {
  const view = renderWithProviders(<Cart />, {
    route: '/cart',
    reducer: { cart: cartReducer },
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
const summary = () => screen.getByRole('complementary', { name: 'Order Summary' });

beforeEach(() => {
  api.get.mockResolvedValue({ data: [mouse] });
});

it('invites to shop when the cart is empty', async () => {
  await renderCart();

  expect(screen.getByRole('link', { name: 'Explore Products' })).toHaveAttribute(
    'href',
    '/products',
  );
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

it('adds an accessory and stops suggesting it', async () => {
  const { store } = await renderCart(laptop);

  await userEvent.click(screen.getByRole('button', { name: 'Add to cart' }));

  expect(store.getState().cart.items[1]).toMatchObject({ kind: 'accessory', options: null });
  expect(screen.queryByRole('heading', { name: 'Complete your setup' })).not.toBeInTheDocument();
});

it('rejects an unknown promo code and applies WELCOME10', async () => {
  await renderCart(laptop);
  const field = screen.getByRole('textbox', { name: 'Promo Code' });

  await userEvent.type(field, 'nope{Enter}');
  expect(field).toHaveAccessibleDescription('Invalid promo code. Please try again.');

  await userEvent.clear(field);
  await userEvent.type(field, 'welcome10{Enter}');
  expect(summary()).toHaveTextContent('−1,000 EGP');
});
