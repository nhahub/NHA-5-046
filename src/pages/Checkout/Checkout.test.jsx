import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes, useLocation } from 'react-router-dom';

import Checkout from './Checkout';
import authReducer from '../../redux/authSlice';
import cartReducer from '../../redux/cartSlice';
import { renderWithProviders } from '../../test/renderWithProviders';
import api from '../../utils/api';

vi.mock('../../utils/api', () => ({ default: { post: vi.fn() } }));

// jsdom has no scrolling; each new step scrolls to the top.
beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

const laptop = {
  key: 'asus-zenbook-14|16 GB|1 TB|1 year',
  productId: 'asus-zenbook-14',
  kind: 'laptop',
  name: 'Zenbook 14 OLED',
  brand: 'ASUS',
  image: null,
  price: 42999,
  warrantyDelta: 0,
  options: { memory: '16 GB', storage: '1 TB', warranty: '1 year' },
  quantity: 1,
  stock: 7,
};

function OrderSuccess() {
  return <output>{useLocation().state.order.id}</output>;
}

function renderCheckout() {
  return renderWithProviders(
    <Routes>
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/order-success" element={<OrderSuccess />} />
    </Routes>,
    {
      route: '/checkout',
      reducer: { auth: authReducer, cart: cartReducer },
      preloadedState: {
        auth: { userId: 'demo-user-1', accounts: [] },
        cart: { items: [laptop], promoCode: null },
      },
    },
  );
}

async function fillShipping(user) {
  await user.type(screen.getByLabelText('City / area'), 'Nasr City');
  await user.type(screen.getByLabelText('Building no.'), '4');
  await user.type(screen.getByLabelText('Floor / apartment'), 'Floor 3');
  await user.click(screen.getByRole('button', { name: 'Continue to payment' }));
}

it('fills the shipping step from the account and asks for the missing fields', async () => {
  const user = userEvent.setup();
  renderCheckout();

  expect(screen.getByLabelText('Email')).toHaveValue('marwan@worktech.com');
  expect(screen.getByLabelText('Street')).toHaveValue('16 El Tayaran St');

  await user.click(screen.getByRole('button', { name: 'Continue to payment' }));

  expect(screen.getByText('Enter the city or area.')).toBeInTheDocument();
  expect(screen.getByLabelText('City / area')).toHaveFocus();
  expect(screen.getByRole('radio', { name: /Express/ })).toBeInTheDocument();
});

it('offers express delivery only in Cairo and Giza', async () => {
  const user = userEvent.setup();
  renderCheckout();

  await user.selectOptions(screen.getByLabelText('Governorate'), 'Alexandria');

  expect(screen.queryByRole('radio', { name: /Express/ })).not.toBeInTheDocument();
});

// It types a whole form: 15 s, as the 5 s default is not always enough with every file running.
it('goes through the 3 steps and saves the order', async () => {
  const user = userEvent.setup();
  api.post.mockImplementation((url, order) => Promise.resolve({ data: order }));
  const { store } = renderCheckout();

  await fillShipping(user);
  await user.type(screen.getByLabelText('Name on card'), 'Marwan Tarek');
  await user.type(screen.getByLabelText('Card number'), '4111 1111 1111 4021');
  await user.type(screen.getByLabelText('Expiry'), '08 / 30');
  await user.type(screen.getByLabelText('CVV'), '123');
  await user.click(screen.getByRole('button', { name: 'Continue to review' }));

  expect(screen.getByText('Card ending 4021')).toBeInTheDocument();
  const place = screen.getByRole('button', { name: 'Place order · 42,999 EGP' });

  await user.click(place);
  expect(screen.getByText('Accept the policies to place the order.')).toBeInTheDocument();
  expect(api.post).not.toHaveBeenCalled();

  await user.click(screen.getByRole('checkbox', { name: /I agree/ }));
  await user.click(place);

  expect(api.post).toHaveBeenCalledWith(
    '/orders',
    expect.objectContaining({
      userId: 'demo-user-1',
      status: 'placed',
      shipping: {
        fullName: 'Marwan Tarek',
        phone: '01022334455',
        city: 'Nasr City, Cairo',
        address: '16 El Tayaran St, Building 4, Floor 3',
      },
      payment: { method: 'card', last4: '4021' },
      totals: { subtotal: 42999, shipping: 0, discount: 0, total: 42999 },
    }),
  );
  expect(await screen.findByText(/^WT-/)).toBeInTheDocument();
  expect(store.getState().cart.items).toEqual([]);
}, 15000);
