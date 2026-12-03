import { screen } from '@testing-library/react';

import OrderSuccess from './OrderSuccess';
import authReducer from '../../redux/authSlice';
import { renderWithProviders } from '../../test/renderWithProviders';

const order = {
  id: 'WT-1764756000000',
  userId: 'demo-user-1',
  createdAt: '2026-12-03T10:00:00Z',
  status: 'placed',
  items: [
    {
      productId: 'asus-zenbook-14',
      kind: 'laptop',
      name: 'Zenbook 14 OLED',
      price: 42999,
      quantity: 1,
      options: { memory: '16 GB', storage: '1 TB', warranty: '1 year' },
    },
    { productId: 'acc-sleeve-14', kind: 'accessory', name: 'Sleeve 14"', price: 390, quantity: 2 },
  ],
  shipping: {
    fullName: 'Marwan Tarek',
    phone: '01022334455',
    city: 'Nasr City, Cairo',
    address: '16 El Tayaran St, Building 4, Floor 3',
  },
  payment: { method: 'card', last4: '4021' },
  totals: { subtotal: 43779, shipping: 0, discount: 0, total: 43779 },
};

function renderPage(state) {
  renderWithProviders(<OrderSuccess />, {
    route: { pathname: '/order-success', state },
    reducer: { auth: authReducer },
    preloadedState: { auth: { userId: 'demo-user-1', accounts: [] } },
  });
}

it('confirms the order placed at checkout', () => {
  renderPage({ order });

  expect(
    screen.getByRole('heading', { level: 1, name: 'Thanks, Marwan. Your order is confirmed.' }),
  ).toBeInTheDocument();
  expect(screen.getByText(/m•••@worktech\.com/)).toBeInTheDocument();
  expect(screen.getByText(/010 •••• 4455/)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Items · 3' })).toBeInTheDocument();
  expect(screen.getByText('16 GB · 1 TB · 1 year ·', { exact: false })).toBeInTheDocument();
  expect(screen.getByText('43,779 EGP')).toBeInTheDocument();
  expect(screen.getByText('Card ending 4021 · charged 43,779 EGP')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Track this order' })).toHaveAttribute(
    'href',
    '/orders/WT-1764756000000',
  );
});

it('explains where the orders are when opened without one', () => {
  renderPage(undefined);

  expect(screen.getByText('No order to show here')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'View my orders' })).toHaveAttribute('href', '/orders');
});
