import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { renderWithProviders } from '@/test/renderWithProviders';
import { authReducer } from '@features/auth';
import { cartReducer } from '@features/cart';
import { ProductCard, useProductCardActions } from '@features/catalog';
import { compareReducer } from '@features/compare';
import { wishlistReducer } from '@features/wishlist';
import Cart from '@pages/Cart';

import SiteHeader from './layout/SiteHeader';

vi.mock('../features/cart/api/accessoriesApi', () => ({
  accessoriesApi: {},
  useGetAccessoriesQuery: () => ({ data: [] }),
}));

const laptopA = {
  id: 'laptop-a',
  brand: 'ASUS',
  name: 'Zenbook 14',
  price: 45000,
  oldPrice: null,
  images: ['/img/zenbook.png'],
  stock: 5,
  specs: { cpu: 'Core i7', ram: 16, storage: 512, gpu: 'RTX 4060' },
};

const laptopOutOfStock = {
  id: 'laptop-oos',
  brand: 'Lenovo',
  name: 'Legion 5',
  price: 55000,
  oldPrice: null,
  images: ['/img/legion.png'],
  stock: 0,
  specs: { cpu: 'Ryzen 7', ram: 16, storage: 512, gpu: 'RTX 4070' },
};

function StoreView() {
  const actionsOf = useProductCardActions();
  return (
    <div>
      <SiteHeader />
      <main>
        <ProductCard product={laptopA} {...actionsOf(laptopA)} />
        <ProductCard product={laptopOutOfStock} {...actionsOf(laptopOutOfStock)} />
      </main>
    </div>
  );
}

function TestApp() {
  return (
    <Routes>
      <Route path="/" element={<StoreView />} />
      <Route
        path="/cart"
        element={
          <div>
            <SiteHeader />
            <Cart />
          </div>
        }
      />
    </Routes>
  );
}

describe('Add-to-cart feedback and dynamic cart indicator', () => {
  it('handles add-to-cart feedback, immediate badge updates, and out-of-stock guard', async () => {
    const user = userEvent.setup();
    renderWithProviders(<TestApp />, {
      reducer: {
        auth: authReducer,
        cart: cartReducer,
        compare: compareReducer,
        wishlist: wishlistReducer,
      },
      preloadedState: {
        auth: { userId: null, accounts: [] },
        cart: { items: [], promoCode: null },
      },
    });

    // 1. Initial state: badge is hidden
    expect(screen.queryByTestId('cart-badge')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Cart, 0 items' })).toBeInTheDocument();

    // 2. Add in-stock product
    const addButtons = screen.getAllByRole('button', { name: 'Add to cart' });
    await user.click(addButtons[0]);

    // Toast notification appears
    expect(screen.getByRole('status')).toHaveTextContent(/added to cart successfully/i);
    // Badge immediately updates to 1
    const badge = screen.getByTestId('cart-badge');
    expect(badge).toHaveTextContent('1');
    expect(screen.getByRole('link', { name: 'Cart, 1 item' })).toBeInTheDocument();

    // 3. Add again -> updates count to 2, avoids duplicate toast DOM stacking
    await user.click(addButtons[0]);
    expect(screen.getByTestId('cart-badge')).toHaveTextContent('2');
    expect(screen.getAllByTestId('toast-notification')).toHaveLength(1);

    // 4. Out of stock button is disabled and does not add or toast
    const outOfStockBtn = screen.getByRole('button', { name: /out of stock/i });
    expect(outOfStockBtn).toBeDisabled();
    await user.click(outOfStockBtn);
    expect(screen.getByTestId('cart-badge')).toHaveTextContent('2');

    // 5. Navigate to cart: badge persists and remains 2
    await user.click(screen.getByRole('link', { name: 'Cart, 2 items' }));
    expect(screen.getByTestId('cart-badge')).toHaveTextContent('2');

    // 6. Clear cart -> badge immediately disappears
    const clearBtn = screen.getByRole('button', { name: /clear cart/i });
    await user.click(clearBtn);
    expect(screen.queryByTestId('cart-badge')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Cart, 0 items' })).toBeInTheDocument();
  });
});
