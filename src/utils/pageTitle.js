import { matchPath } from 'react-router-dom';

import { PATHS } from '../constants/routes';

// The key in layout.json "titles" for each route that has one fixed title.
const TITLES = {
  [PATHS.HOME]: 'home',
  [PATHS.PRODUCTS]: 'products',
  [PATHS.SEARCH]: 'search',
  [PATHS.CART]: 'cart',
  [PATHS.CHECKOUT]: 'checkout',
  [PATHS.ORDER_SUCCESS]: 'orderSuccess',
  [PATHS.AUTH]: 'auth',
  [PATHS.ACCOUNT]: 'account',
  [PATHS.ORDERS]: 'orders',
  [PATHS.WISHLIST]: 'wishlist',
  [PATHS.FINDER]: 'finder',
  [PATHS.COMPARE]: 'compare',
  [PATHS.ABOUT]: 'about',
  [PATHS.CONTACT]: 'contact',
  [PATHS.FAQ]: 'faq',
  [PATHS.POLICIES]: 'policies',
};

/**
 * The browser tab title of a route, as { key, values } for t(`titles.${key}`, values).
 * Product details returns null: the page names the laptop once it has loaded.
 * Order details names the order, a search names its words; an unknown path is the 404 page.
 */
export function pageTitle(pathname, search = '') {
  if (matchPath(PATHS.PRODUCT_DETAILS, pathname)) return null;

  const order = matchPath(PATHS.ORDER_DETAILS, pathname);
  if (order) return { key: 'order', values: { id: order.params.id } };

  const query = new URLSearchParams(search).get('q')?.trim();
  if (query && matchPath(PATHS.SEARCH, pathname)) return { key: 'searchFor', values: { query } };

  const route = Object.keys(TITLES).find((path) => matchPath(path, pathname));
  return { key: route ? TITLES[route] : 'notFound' };
}
