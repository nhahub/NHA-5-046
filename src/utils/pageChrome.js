import { matchPath } from 'react-router-dom';

import { PATHS } from '../constants/routes';

// Pages with a header of their own in Figma: logo and one item at the end, no top bar.
const SIMPLE = {
  [PATHS.CHECKOUT]: 'checkout',
  [PATHS.ORDER_SUCCESS]: 'orderSuccess',
  [PATHS.FINDER]: 'finder',
};

// Content pages: a shorter main row of links in place of the search. The value is the link marked.
// Contact has a link of its own (Salem's call, 6 Dec); Figma marks Help there.
const SHORT = {
  [PATHS.ABOUT]: 'about',
  [PATHS.CONTACT]: 'contact',
  [PATHS.FAQ]: 'help',
  [PATHS.POLICIES]: 'help',
};

// Shopping pages: the category row under the header and the full 4-column footer.
const CATALOG = [PATHS.HOME, PATHS.PRODUCTS, PATHS.SEARCH, PATHS.PRODUCT_DETAILS];

const matches = (patterns, pathname) =>
  patterns.some((pattern) => matchPath({ path: pattern, end: true }, pathname));

/**
 * Which header and footer a page gets (Figma, design system Header and Footer):
 * - header: store (search) | short (content links) | simple (logo + one item) | none
 * - footer: full | compact | simple (white row) | none
 * Sign in (/auth) is a split screen of its own: no header, no footer.
 * - simple: which simple header; current: the link marked in the short header;
 *   categories: the category row; mobileSearch: the search row under the header on phones.
 * An unknown path is the 404 page, which uses the short header.
 */
export function pageChrome(pathname) {
  if (pathname === PATHS.AUTH) return { header: 'none', footer: 'none' };

  if (SIMPLE[pathname]) {
    return {
      header: 'simple',
      simple: SIMPLE[pathname],
      footer: pathname === PATHS.FINDER ? 'none' : 'simple',
    };
  }

  const known = matches(Object.values(PATHS), pathname);
  if (SHORT[pathname] || !known) {
    return { header: 'short', current: SHORT[pathname] ?? null, footer: 'compact' };
  }

  const catalog = matches(CATALOG, pathname);
  return {
    header: 'store',
    footer: catalog ? 'full' : 'compact',
    categories: catalog,
    mobileSearch: pathname === PATHS.HOME,
  };
}
