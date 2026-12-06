import { describe, expect, it } from 'vitest';

import { pageChrome } from './pageChrome';

describe('pageChrome', () => {
  it('gives the shopping pages the store header, the category row and the full footer', () => {
    for (const path of ['/', '/products', '/search', '/products/asus-zenbook-14']) {
      expect(pageChrome(path)).toMatchObject({ header: 'store', footer: 'full', categories: true });
    }
    expect(pageChrome('/').mobileSearch).toBe(true);
    expect(pageChrome('/products').mobileSearch).toBe(false);
  });

  it('gives cart and account pages the store header and the compact footer', () => {
    for (const path of [
      '/cart',
      '/compare',
      '/account',
      '/orders',
      '/orders/WT-10001',
      '/wishlist',
    ]) {
      expect(pageChrome(path)).toMatchObject({
        header: 'store',
        footer: 'compact',
        categories: false,
      });
    }
  });

  it('gives sign in no header and no footer: it is a split screen of its own', () => {
    expect(pageChrome('/auth')).toEqual({ header: 'none', footer: 'none' });
  });

  it('gives content pages and the 404 page the short header', () => {
    expect(pageChrome('/about')).toEqual({ header: 'short', current: 'about', footer: 'compact' });
    expect(pageChrome('/contact')).toMatchObject({ header: 'short', current: 'contact' });
    expect(pageChrome('/faq')).toMatchObject({ header: 'short', current: 'help' });
    expect(pageChrome('/no-such-page')).toEqual({
      header: 'short',
      current: null,
      footer: 'compact',
    });
  });

  it('gives Checkout, Order success and the Finder their simple header', () => {
    expect(pageChrome('/checkout')).toEqual({
      header: 'simple',
      simple: 'checkout',
      footer: 'simple',
    });
    expect(pageChrome('/order-success')).toMatchObject({
      simple: 'orderSuccess',
      footer: 'simple',
    });
    expect(pageChrome('/finder')).toMatchObject({ simple: 'finder', footer: 'none' });
  });
});
