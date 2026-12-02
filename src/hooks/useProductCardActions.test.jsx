import { configureStore } from '@reduxjs/toolkit';
import { act, renderHook, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';

import { useProductCardActions } from './useProductCardActions';
import ToastProvider from '../components/ui/ToastProvider';
import cartReducer, { selectCartCount, selectCartItems } from '../redux/cartSlice';
import compareReducer, { selectCompareIds } from '../redux/compareSlice';
import wishlistReducer, { selectWishlistItems } from '../redux/wishlistSlice';

const sampleProduct = {
  id: 'laptop-1',
  brand: 'ASUS',
  name: 'ROG Strix G16',
  price: 45990,
  oldPrice: null,
  images: ['/img/rog.png'],
  stock: 5,
  specs: {
    cpu: 'Intel Core i7-13650HX',
    ram: 16,
    storage: 1024,
    gpu: 'NVIDIA GeForce RTX 4060',
  },
  options: {
    memory: [
      { label: '16 GB', delta: 0 },
      { label: '32 GB', delta: 5500 },
    ],
    storage: [{ label: '1 TB', delta: 0 }],
    warranty: [{ label: '1 year', delta: 0 }],
  },
};

function createWrapper(preloadedState) {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
      compare: compareReducer,
      wishlist: wishlistReducer,
    },
    preloadedState,
  });

  function Wrapper({ children }) {
    return (
      <Provider store={store}>
        <ToastProvider>{children}</ToastProvider>
      </Provider>
    );
  }

  return { store, Wrapper };
}

describe('useProductCardActions', () => {
  it('returns false for inWishlist and inCompare initially, and true when present in store', () => {
    const { Wrapper: emptyWrapper } = createWrapper();
    const { result: emptyResult } = renderHook(() => useProductCardActions(), {
      wrapper: emptyWrapper,
    });

    expect(emptyResult.current(sampleProduct)).toMatchObject({
      inWishlist: false,
      inCompare: false,
    });

    const { Wrapper: activeWrapper } = createWrapper({
      wishlist: { items: [{ productId: 'laptop-1', savedPrice: 45990 }] },
      compare: { items: ['laptop-1'] },
    });
    const { result: activeResult } = renderHook(() => useProductCardActions(), {
      wrapper: activeWrapper,
    });

    expect(activeResult.current(sampleProduct)).toMatchObject({
      inWishlist: true,
      inCompare: true,
    });
  });

  it('adds the product to the cart store on onAddToCart', () => {
    const { store, Wrapper } = createWrapper();
    const { result } = renderHook(() => useProductCardActions(), { wrapper: Wrapper });

    act(() => {
      result.current(sampleProduct).onAddToCart();
    });

    expect(selectCartCount(store.getState())).toBe(1);
    expect(screen.getByRole('status')).toHaveTextContent('Added to cart successfully');
  });

  it('does not add an out-of-stock product', () => {
    const { store, Wrapper } = createWrapper();
    const { result } = renderHook(() => useProductCardActions(), { wrapper: Wrapper });

    let added;
    act(() => {
      added = result.current({ ...sampleProduct, stock: 0 }).onAddToCart();
    });

    expect(added).toBe(false);
    expect(selectCartCount(store.getState())).toBe(0);
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('stops at the stock limit and says why', () => {
    const { store, Wrapper } = createWrapper();
    const { result } = renderHook(() => useProductCardActions(), { wrapper: Wrapper });

    for (let i = 0; i < 5; i += 1) {
      act(() => {
        result.current(sampleProduct).onAddToCart();
      });
    }
    expect(selectCartCount(store.getState())).toBe(5);

    let added;
    act(() => {
      added = result.current(sampleProduct).onAddToCart();
    });

    expect(added).toBe(false);
    expect(selectCartCount(store.getState())).toBe(5);
    expect(screen.getByRole('status')).toHaveTextContent(
      'You already have the most units allowed of this item.',
    );
  });

  it('uses one line for a card and for its default options on the product page', () => {
    const { store, Wrapper } = createWrapper();
    const { result } = renderHook(() => useProductCardActions(), { wrapper: Wrapper });

    act(() => {
      result.current(sampleProduct).onAddToCart();
      result
        .current(sampleProduct, {
          selection: { memory: '16 GB', storage: '1 TB', warranty: '1 year' },
        })
        .onAddToCart();
    });

    expect(selectCartItems(store.getState())).toHaveLength(1);
    expect(selectCartItems(store.getState())[0]).toMatchObject({ kind: 'laptop', quantity: 2 });
  });

  it('saves the product to the wishlist with its base price', () => {
    const { store, Wrapper } = createWrapper();
    const { result } = renderHook(() => useProductCardActions(), { wrapper: Wrapper });

    act(() => {
      result.current(sampleProduct, { selection: { memory: '32 GB' } }).onToggleWishlist();
    });

    expect(selectWishlistItems(store.getState())[0]).toMatchObject({
      productId: 'laptop-1',
      savedPrice: 45990,
    });
  });

  it('toggles the product id in the compare store on onToggleCompare', () => {
    const { store, Wrapper } = createWrapper();
    const { result } = renderHook(() => useProductCardActions(), { wrapper: Wrapper });

    act(() => {
      result.current(sampleProduct).onToggleCompare();
    });
    expect(selectCompareIds(store.getState())).toEqual(['laptop-1']);

    act(() => {
      result.current(sampleProduct).onToggleCompare();
    });
    expect(selectCompareIds(store.getState())).toEqual([]);
  });
});
