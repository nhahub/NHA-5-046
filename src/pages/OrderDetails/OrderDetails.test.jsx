import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';

import OrderDetails from './OrderDetails';
import authReducer from '../../redux/authSlice';
import { renderWithProviders } from '../../test/renderWithProviders';
import { waitForData } from '../../test/waitForData';
import api from '../../utils/api';

vi.mock('../../utils/api', () => ({ default: { get: vi.fn(), patch: vi.fn() } }));

const placed = {
  id: 'WT-10005',
  userId: 'demo-user-1',
  status: 'placed',
  createdAt: '2026-11-08T10:00:00Z',
  items: [
    {
      productId: 'asus-zenbook-14',
      kind: 'laptop',
      name: 'Zenbook 14 OLED',
      price: 76999,
      quantity: 1,
      options: { memory: '16 GB', storage: '512 GB', warranty: '1 year' },
    },
    {
      productId: 'acc-mouse',
      kind: 'accessory',
      name: 'G305 mouse',
      price: 1290,
      quantity: 2,
      options: null,
    },
  ],
  shipping: {
    fullName: 'Marwan Tarek',
    phone: '01022334455',
    city: 'Cairo',
    address: '16 El Tayaran St',
  },
  payment: { method: 'cod' },
  totals: { subtotal: 79579, shipping: 0, discount: 0, total: 79579 },
};
// order: what GET /orders/WT-10005 answers; an Error means the request failed.
async function renderOrder(order) {
  if (order instanceof Error) api.get.mockRejectedValue(order);
  else api.get.mockResolvedValue({ data: order });
  renderWithProviders(
    <Routes>
      <Route path="/orders/:id" element={<OrderDetails />} />
    </Routes>,
    {
      route: '/orders/WT-10005',
      reducer: { auth: authReducer },
      preloadedState: { auth: { userId: 'demo-user-1', accounts: [] } },
    },
  );
  await waitForData();
}

beforeEach(() => {
  api.get.mockReset();
  api.patch.mockReset();
});

it('shows the items, the address, the payment and the total', async () => {
  await renderOrder(placed);

  expect(api.get).toHaveBeenCalledWith('/orders/WT-10005');
  expect(screen.getByRole('link', { name: 'Zenbook 14 OLED' })).toHaveAttribute(
    'href',
    '/products/asus-zenbook-14',
  );
  expect(screen.queryByRole('link', { name: 'G305 mouse' })).not.toBeInTheDocument();
  expect(screen.getByText('16 El Tayaran St')).toBeInTheDocument();
  expect(screen.getByText('Cash on delivery')).toBeInTheDocument();
  expect(screen.getByRole('complementary')).toHaveTextContent('79,579 EGP');
});

it('marks the current step', async () => {
  await renderOrder({ ...placed, status: 'shipped' });

  expect(screen.getByRole('listitem', { current: 'step' })).toHaveTextContent('With courier');
});

it('cancels a placed order after it asks', async () => {
  api.patch.mockResolvedValue({ data: { ...placed, status: 'cancelled' } });
  await renderOrder(placed);

  await userEvent.click(screen.getByRole('button', { name: 'Cancel order' }));
  expect(api.patch).not.toHaveBeenCalled();
  await userEvent.click(screen.getByRole('button', { name: 'Yes, cancel it' }));

  expect(api.patch).toHaveBeenCalledWith('/orders/WT-10005', { status: 'cancelled' });
  expect(screen.queryByRole('button', { name: 'Cancel order' })).not.toBeInTheDocument();
});

it.each(['processing', 'shipped', 'delivered', 'cancelled', 'unknown'])(
  'cannot cancel a %s order',
  async (status) => {
    await renderOrder({ ...placed, status });

    expect(screen.queryByRole('button', { name: 'Cancel order' })).not.toBeInTheDocument();
  },
);

it('says when cancelling failed', async () => {
  api.patch.mockRejectedValue(new Error('Network Error'));
  await renderOrder(placed);

  await userEvent.click(screen.getByRole('button', { name: 'Cancel order' }));
  await userEvent.click(screen.getByRole('button', { name: 'Yes, cancel it' }));

  expect(screen.getByRole('alert')).toHaveTextContent('The order was not cancelled. Try again.');
});

it.each([
  ['missing', Object.assign(new Error('Not found'), { response: { status: 404 } })],
  ["another user's", { ...placed, userId: 'someone-else' }],
])('hides a %s order', async (name, order) => {
  await renderOrder(order);

  expect(screen.getByRole('heading', { name: 'Order not found' })).toBeInTheDocument();
  expect(screen.queryByText('Marwan Tarek')).not.toBeInTheDocument();
});

it('offers to try again when the order did not load', async () => {
  await renderOrder(new Error('Network Error'));

  expect(screen.getByRole('alert')).toBeInTheDocument();
  api.get.mockResolvedValue({ data: placed });
  await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
  await waitForData();

  expect(screen.getByText('16 El Tayaran St')).toBeInTheDocument();
});
