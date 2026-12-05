import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';

import Cart from './Cart';
import Navbar from '../../components/Layout/Navbar';
import ProductCard from '../../components/products/ProductCard';
import { useProductCardActions } from '../../hooks/useProductCardActions';
import authReducer from '../../redux/authSlice';
import cartReducer from '../../redux/cartSlice';
import compareReducer from '../../redux/compareSlice';
import wishlistReducer from '../../redux/wishlistSlice';
import { renderWithProviders } from '../../test/renderWithProviders';
import { waitForData } from '../../test/waitForData';
import api from '../../utils/api';

vi.mock('../../utils/api', () => ({ default: { get: vi.fn() } }));

const zenbook = {
  id: 'laptop-a',
  brand: 'ASUS',
  name: 'Zenbook 14',
  price: 45000,
  oldPrice: null,
  images: ['/img/zenbook.png'],
  stock: 5,
  specs: { cpu: 'Core i7', ram: 16, storage: 512, gpu: 'RTX 4060' },
};
const legion = { ...zenbook, id: 'laptop-oos', brand: 'Lenovo', name: 'Legion 5', stock: 0 };
const mouse = {
  id: 'acc-mouse',
  kind: 'accessory',
  category: 'mouse',
  brand: 'Logitech',
  name: 'G305 mouse',
  price: 1290,
  stock: 30,
};

function Shop() {
  const actionsOf = useProductCardActions();
  return (
    <>
      <ProductCard product={zenbook} {...actionsOf(zenbook)} />
      <ProductCard product={legion} {...actionsOf(legion)} />
    </>
  );
}

function TestApp() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

const cartLink = (name) => screen.getByRole('link', { name });

beforeEach(() => {
  api.get.mockResolvedValue({ data: [mouse] });
});

// A long flow (about 15 clicks): 15 s, as the 5 s default is not always enough with every file running.
it('says each add, follows it on the badge, and blocks what cannot be added', async () => {
  const user = userEvent.setup();
  renderWithProviders(<TestApp />, {
    reducer: {
      auth: authReducer,
      cart: cartReducer,
      compare: compareReducer,
      wishlist: wishlistReducer,
    },
  });

  expect(cartLink('Cart, 0 items')).toHaveTextContent(/^Cart$/);

  const [addZenbook] = screen.getAllByRole('button', { name: 'Add to cart' });
  await user.click(addZenbook);
  expect(screen.getByRole('status')).toHaveTextContent('Added to cart successfully');
  expect(cartLink('Cart, 1 item')).toHaveTextContent('1');

  await user.click(addZenbook);
  expect(cartLink('Cart, 2 items')).toHaveTextContent('2');

  // Out of stock: the button is disabled and nothing changes.
  const outOfStock = screen.getByRole('button', { name: 'Out of stock' });
  expect(outOfStock).toBeDisabled();
  await user.click(outOfStock);
  expect(cartLink('Cart, 2 items')).toBeInTheDocument();

  // Up to the stock (5); the sixth add is refused with a reason.
  for (let i = 0; i < 4; i += 1) await user.click(addZenbook);
  expect(cartLink('Cart, 5 items')).toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent(
    'You already have the most units allowed of this item.',
  );

  // The cart page adds accessories the same way.
  await user.click(cartLink('Cart, 5 items'));
  await waitForData();
  await user.click(screen.getByRole('button', { name: `Add ${mouse.name} to cart` }));
  // The cart page has live regions of its own, so the toast is found by its text.
  expect(screen.getByText('Added to cart successfully')).toBeInTheDocument();
  expect(cartLink('Cart, 6 items')).toBeInTheDocument();

  for (const remove of screen.getAllByRole('button', { name: /^Remove / }))
    await user.click(remove);
  expect(cartLink('Cart, 0 items')).toHaveTextContent(/^Cart$/);
}, 15000);
