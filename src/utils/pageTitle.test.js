import { describe, expect, it } from 'vitest';

import { pageTitle } from './pageTitle';

describe('pageTitle', () => {
  it('gives each page its title key', () => {
    expect(pageTitle('/')).toEqual({ key: 'home' });
    expect(pageTitle('/products')).toEqual({ key: 'products' });
    expect(pageTitle('/cart')).toEqual({ key: 'cart' });
    expect(pageTitle('/orders')).toEqual({ key: 'orders' });
    expect(pageTitle('/order-success')).toEqual({ key: 'orderSuccess' });
    expect(pageTitle('/policies')).toEqual({ key: 'policies' });
  });

  it('names the order on Order details', () => {
    expect(pageTitle('/orders/WT-10001')).toEqual({ key: 'order', values: { id: 'WT-10001' } });
  });

  it('names the search words, or falls back to the plain search title', () => {
    expect(pageTitle('/search', '?q=%20zenbook%20&category=all')).toEqual({
      key: 'searchFor',
      values: { query: 'zenbook' },
    });
    expect(pageTitle('/search', '?q=')).toEqual({ key: 'search' });
  });

  it('leaves Product details to the page and gives unknown paths the 404 title', () => {
    expect(pageTitle('/products/asus-zenbook-14')).toBeNull();
    expect(pageTitle('/no-such-page')).toEqual({ key: 'notFound' });
  });
});
