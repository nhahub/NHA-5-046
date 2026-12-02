import { act, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Navbar from './Navbar';
import i18n from '../../i18n/i18n';
import authReducer from '../../redux/authSlice';
import cartReducer, { addItem, clearCart, removeItem } from '../../redux/cartSlice';
import compareReducer from '../../redux/compareSlice';
import { renderWithProviders } from '../../test/renderWithProviders';

const line = {
  key: 'laptop-1',
  productId: 'laptop-1',
  kind: 'laptop',
  name: 'ROG Strix G16',
  price: 45990,
  quantity: 1,
  stock: 10,
  options: null,
};

function renderNavbar(items = []) {
  return renderWithProviders(<Navbar />, {
    reducer: { auth: authReducer, cart: cartReducer, compare: compareReducer },
    preloadedState: { cart: { items, promoCode: null } },
  });
}

const cartLink = (count) =>
  screen.getByRole('link', { name: `Cart, ${count} ${count === 1 ? 'item' : 'items'}` });

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

it('hides the badge while the cart is empty', () => {
  renderNavbar();

  expect(cartLink(0)).toHaveTextContent(/^Cart$/);
});

it('shows the number of units on the badge', () => {
  renderNavbar([{ ...line, quantity: 3 }]);

  expect(within(cartLink(3)).getByText('3')).toBeInTheDocument();
});

it('shows 99+ above 99 units', () => {
  renderNavbar([{ ...line, quantity: 150 }]);

  expect(within(cartLink(150)).getByText('99+')).toBeInTheDocument();
});

it('follows the cart as lines are added, removed and cleared', () => {
  const { store } = renderNavbar();

  act(() => store.dispatch(addItem(line)));
  expect(within(cartLink(1)).getByText('1')).toBeInTheDocument();

  act(() => store.dispatch(addItem({ ...line, productId: 'laptop-2' })));
  expect(within(cartLink(2)).getByText('2')).toBeInTheDocument();

  act(() => store.dispatch(removeItem('laptop-2')));
  expect(within(cartLink(1)).getByText('1')).toBeInTheDocument();

  act(() => store.dispatch(clearCart()));
  expect(cartLink(0)).toHaveTextContent(/^Cart$/);
});

it('keeps the count when the language changes', async () => {
  renderNavbar([{ ...line, quantity: 2 }]);

  await userEvent.click(screen.getByRole('button', { name: 'العربية' }));

  expect(screen.getByText('2')).toBeInTheDocument();
});
