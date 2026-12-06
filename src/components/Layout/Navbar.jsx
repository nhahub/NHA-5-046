import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';

import HeaderSearch from './HeaderSearch';
import Logo from './Logo';
import MobileMenu from './MobileMenu';
import TopBar from './TopBar';
import { PATHS } from '../../constants/routes';
import { selectCurrentUser } from '../../redux/authSlice';
import { selectCartCount } from '../../redux/cartSlice';
import { selectCompareCount } from '../../redux/compareSlice';
import Container from '../ui/Container';
import Icon from '../ui/Icon';

// Shown from the tablet width; turn blue on hover like every store link. The current one is underlined.
const LINK_BASE =
  'hidden h-11 items-center gap-2 text-ui font-medium text-ink hover:text-blue-hover aria-[current=page]:shadow-nav md:inline-flex';
const LINK = `${LINK_BASE} px-3`;
// The six content links share the tablet row: tighter below 1200px, never on two lines.
const SHORT_LINK = `${LINK_BASE} whitespace-nowrap px-2 xl:px-3`;
const COUNT = 'font-mono text-caption text-text-muted';

// Dark cart button, a little lighter on hover. relative: the badge sits on its corner.
const CART =
  'relative inline-flex h-11 flex-none items-center gap-2 rounded-md bg-ink px-3.5 text-ui font-medium text-surface transition-colors duration-150 hover:bg-ink-hover hover:text-surface';
// Gold count on the button's top-end corner, clear of the icon and the label.
// The white ring cuts it out of the button edge.
const BADGE =
  'absolute -end-2 -top-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1.25 font-mono text-caption leading-none font-bold text-ink ring-2 ring-surface motion-safe:animate-badge-pop';
// The badge shows 99+ above this.
const MAX_BADGE = 99;

// The short header's links (About, Contact, FAQ, Policies, 404) and the key that marks each.
const SHORT_LINKS = [
  { key: 'laptops', to: PATHS.PRODUCTS, label: 'nav.laptops' },
  { key: 'finder', to: PATHS.FINDER, label: 'nav.finder' },
  { key: 'compare', to: PATHS.COMPARE, label: 'nav.compare' },
  { key: 'about', to: PATHS.ABOUT, label: 'nav.about' },
  { key: 'contact', to: PATHS.CONTACT, label: 'nav.contact' },
  { key: 'help', to: PATHS.FAQ, label: 'nav.help' },
];

const initials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

/**
 * Store header: top bar, then logo, search (store) or content links (short), the account and
 * the cart. Below 834px: logo, cart and the menu button; Home adds a search row.
 */
function Navbar({ variant = 'store', current = null, mobileSearch = false }) {
  const { t } = useTranslation('layout');
  const { pathname, search } = useLocation();
  const cartCount = useSelector(selectCartCount);
  const compareCount = useSelector(selectCompareCount);
  const user = useSelector(selectCurrentUser);
  const [menuOpen, setMenuOpen] = useState(false);
  const isStore = variant === 'store';

  return (
    <>
      <TopBar />
      <header className="sticky top-0 z-20 border-b border-line bg-surface">
        <Container className="flex items-center gap-4 py-3.5 xl:gap-8">
          <Logo />

          {isStore ? (
            <div className="hidden min-w-0 flex-1 md:flex">
              {/* A new search in the address bar starts the field again. */}
              <HeaderSearch key={search} id="header-search" withCategory />
            </div>
          ) : (
            <nav className="hidden flex-1 items-center gap-1 md:flex" aria-label={t('nav.main')}>
              {SHORT_LINKS.map((link) => (
                <Link
                  key={link.key}
                  to={link.to}
                  className={SHORT_LINK}
                  aria-current={link.key === current ? 'page' : undefined}
                >
                  {t(link.label)}
                </Link>
              ))}
            </nav>
          )}

          <nav className="ms-auto flex flex-none items-center gap-1" aria-label={t('nav.tools')}>
            {isStore && (
              <>
                <Link
                  to={PATHS.COMPARE}
                  className={LINK}
                  aria-current={pathname === PATHS.COMPARE ? 'page' : undefined}
                >
                  <Icon name="compare" />
                  {t('nav.compare')} <span className={COUNT}>({compareCount})</span>
                </Link>
                <Link to={PATHS.WISHLIST} className={LINK} aria-label={t('nav.wishlist')}>
                  <Icon name="heart" />
                </Link>
              </>
            )}
            {user ? (
              <Link to={PATHS.ACCOUNT} className={LINK} aria-label={t('nav.account')}>
                <span
                  className="flex size-8 items-center justify-center rounded-full bg-ink font-mono text-caption font-semibold text-surface"
                  aria-hidden="true"
                >
                  {initials(user.fullName)}
                </span>
                <span className="hidden xl:inline" aria-hidden="true">
                  <bdi>{user.fullName.split(' ')[0]}</bdi>
                </span>
              </Link>
            ) : (
              <Link to={PATHS.AUTH} className={LINK} aria-label={t('nav.signIn')}>
                <Icon name="user" />
              </Link>
            )}
            <Link
              to={PATHS.CART}
              className={CART}
              aria-label={t('nav.cartWithCount', { count: cartCount })}
            >
              <Icon name="cart" size={18} strokeWidth={1.8} />
              <span className="hidden md:inline-flex">{t('nav.cart')}</span>
              {cartCount > 0 && (
                // A new key replays the pop each time the count changes.
                <span key={cartCount} className={BADGE} aria-hidden="true">
                  {cartCount > MAX_BADGE ? `${MAX_BADGE}+` : cartCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              className="ms-2 inline-flex size-11 cursor-pointer items-center justify-center rounded-md border border-line bg-surface text-ink md:hidden"
              aria-label={t('menu.open')}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Icon name="menu" />
            </button>
          </nav>
        </Container>
      </header>

      {/* Home on phones: the search under the header; it scrolls away with the page. */}
      {mobileSearch && (
        <div className="border-b border-line bg-surface py-3.5 md:hidden">
          <Container>
            <HeaderSearch key={search} id="mobile-search" placeholder={t('search.short')} />
          </Container>
        </div>
      )}

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        user={user}
        compareCount={compareCount}
      />
    </>
  );
}

export default Navbar;
