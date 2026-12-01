import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';

import { renderWithProviders } from '@/test/renderWithProviders';
import { authReducer } from '@features/auth';
import { addItem, cartReducer, clearCart, removeItem } from '@features/cart';
import { compareReducer } from '@features/compare';
import i18n from '@services/i18n';

import SiteHeader from './index';

const sampleItem = {
  key: 'laptop-1',
  productId: 'laptop-1',
  kind: 'laptop',
  name: 'ROG Strix G16',
  price: 45990,
  quantity: 1,
  stock: 10,
  options: null,
};

function renderHeader(preloadedCartState = { items: [], promoCode: null }) {
  return renderWithProviders(<SiteHeader />, {
    reducer: {
      auth: authReducer,
      cart: cartReducer,
      compare: compareReducer,
    },
    preloadedState: {
      auth: { userId: null, accounts: [] },
      cart: preloadedCartState,
      compare: { items: [] },
    },
  });
}

afterEach(async () => {
  await act(async () => {
    await i18n.changeLanguage('en');
  });
});

describe('SiteHeader cart indicator and badge', () => {
  it('hides the badge when the cart is empty and shows accessible empty label', () => {
    renderHeader();

    expect(screen.queryByTestId('cart-badge')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Cart, 0 items' })).toBeInTheDocument();
  });

  it('displays the blue badge with the exact count when products are in cart', () => {
    renderHeader({
      items: [{ ...sampleItem, quantity: 3 }],
      promoCode: null,
    });

    const badge = screen.getByTestId('cart-badge');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent('3');
    expect(screen.getByRole('link', { name: 'Cart, 3 items' })).toBeInTheDocument();
  });

  it('caps large item counts at 99+ gracefully', () => {
    renderHeader({
      items: [{ ...sampleItem, quantity: 150 }],
      promoCode: null,
    });

    const badge = screen.getByTestId('cart-badge');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent('99+');
  });

  it('updates the badge dynamically when items are added and removed', () => {
    const { store } = renderHeader();

    expect(screen.queryByTestId('cart-badge')).not.toBeInTheDocument();

    // Add 1 item
    act(() => {
      store.dispatch(addItem(sampleItem));
    });
    expect(screen.getByTestId('cart-badge')).toHaveTextContent('1');
    expect(screen.getByRole('link', { name: 'Cart, 1 item' })).toBeInTheDocument();

    // Add another item
    act(() => {
      store.dispatch(addItem({ ...sampleItem, key: 'laptop-2', productId: 'laptop-2' }));
    });
    expect(screen.getByTestId('cart-badge')).toHaveTextContent('2');
    expect(screen.getByRole('link', { name: 'Cart, 2 items' })).toBeInTheDocument();

    // Remove one item
    act(() => {
      store.dispatch(removeItem('laptop-2'));
    });
    expect(screen.getByTestId('cart-badge')).toHaveTextContent('1');

    // Clear cart -> badge disappears
    act(() => {
      store.dispatch(clearCart());
    });
    expect(screen.queryByTestId('cart-badge')).not.toBeInTheDocument();
  });

  it('supports language toggle while preserving cart count', async () => {
    renderHeader({
      items: [{ ...sampleItem, quantity: 2 }],
      promoCode: null,
    });

    expect(screen.getByTestId('cart-badge')).toHaveTextContent('2');

    const langBtn = screen.getByText('العربية');
    await userEvent.click(langBtn);

    // Badge count is preserved in Arabic mode
    expect(screen.getByTestId('cart-badge')).toHaveTextContent('2');
  });
});
