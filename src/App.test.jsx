import { configureStore } from '@reduxjs/toolkit';
import { render, screen, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, useLocation } from 'react-router-dom';

import App from './App';
import authReducer from './redux/authSlice';
import cartReducer from './redux/cartSlice';
import compareReducer from './redux/compareSlice';
import wishlistReducer from './redux/wishlistSlice';

function ShowLocation() {
  const location = useLocation();
  return (
    <output data-testid="location" data-from={location.state?.from?.pathname}>
      {location.pathname}
    </output>
  );
}

function openRoute(path, userId = null) {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      cart: cartReducer,
      compare: compareReducer,
      wishlist: wishlistReducer,
    },
    preloadedState: { auth: { userId, accounts: [] } },
  });
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <App />
        <ShowLocation />
      </MemoryRouter>
    </Provider>,
  );
}

it('renders the store frame and the home page', async () => {
  openRoute('/');

  expect(
    within(screen.getByRole('banner')).getByRole('link', { name: 'WorkTech' }),
  ).toHaveAttribute('href', '/');
  expect(screen.getByRole('link', { name: 'Cart, 0 items' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Skip to content' })).toBeInTheDocument();
  expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument();
  expect(screen.getByText(/DEPI graduation project/)).toBeInTheDocument();
});

it.each(['/account', '/orders', '/orders/WT-10001', '/checkout', '/order-success'])(
  'sends a guest from %s to sign in',
  (path) => {
    openRoute(path);

    expect(screen.getByTestId('location')).toHaveTextContent(/^\/auth$/);
    expect(screen.getByTestId('location')).toHaveAttribute('data-from', path);
  },
);

it.each([
  ['/', 'WorkTech · Better Tech. Brighter Future.'],
  ['/cart', 'Cart · WorkTech'],
  ['/search?q=zenbook', 'Results for “zenbook” · WorkTech'],
  ['/no-such-page', 'Page not found · WorkTech'],
])('names the browser tab of %s', (path, title) => {
  openRoute(path);

  expect(document.title).toBe(title);
});

it('lets a signed-in user open the account page', () => {
  openRoute('/account', 'demo-user-1');

  expect(screen.getByTestId('location')).toHaveTextContent(/^\/account$/);
});
