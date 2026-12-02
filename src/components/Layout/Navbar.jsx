import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import logo from '../../assets/worktech-logo.jpg';
import { PATHS } from '../../constants/routes';
import { selectCurrentUser } from '../../redux/authSlice';
import { selectCartCount } from '../../redux/cartSlice';
import { selectCompareCount } from '../../redux/compareSlice';
import Container from '../ui/Container';
import Icon from '../ui/Icon';

// Shown from the tablet width; turn blue on hover like every store link.
const LINK =
  'hidden h-11 items-center gap-2 px-3 text-ui font-medium text-ink hover:text-blue-hover md:inline-flex';
const PROMO_COPIES = [0, 1, 2, 3, 4];
const COUNT = 'font-mono text-caption text-text-muted';

// Dark cart button, a little lighter on hover. relative: the badge sits on its corner.
const CART =
  'relative inline-flex h-11 items-center gap-2 rounded-md bg-ink px-3.5 text-ui font-medium text-surface transition-colors duration-150 hover:bg-ink-hover hover:text-surface';
// Gold count on the button's top-end corner, clear of the icon and the label.
// The white ring cuts it out of the button edge.
const BADGE =
  'absolute -end-2 -top-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1.25 font-mono text-caption leading-none font-bold text-ink ring-2 ring-surface motion-safe:animate-badge-pop';
// The badge shows 99+ above this.
const MAX_BADGE = 99;

/**
 * Store header: promo bar, logo, main links and the cart.
 * Search, the category row and the mobile menu are added next (see the Header component of the Design System).
 */
function Navbar() {
  const { t, i18n } = useTranslation('layout');
  const cartCount = useSelector(selectCartCount);
  const compareCount = useSelector(selectCompareCount);
  const user = useSelector(selectCurrentUser);

  const toggleLanguage = () => i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar');

  return (
    <>
      <div className="flex h-9.25 items-center justify-between gap-10 bg-ink text-caption text-on-ink">
        {/* The promo repeats 5 times and slides; screen readers hear it once. */}
        <div className="overflow-hidden">
          <div className="flex animate-marquee gap-10">
            {PROMO_COPIES.map((copy) => (
              <span
                key={copy}
                className="font-mono tracking-[0.02em] whitespace-nowrap"
                aria-hidden={copy > 0 || undefined}
              >
                {t('promo')}
              </span>
            ))}
          </div>
        </div>
        <div>
          <nav
            className="mx-3 hidden items-center gap-5 whitespace-nowrap md:inline-flex"
            aria-label={t('nav.help')}
          >
            <Link to={PATHS.ORDERS} className="text-on-ink hover:text-blue-hover">
              {t('nav.trackOrder')}
            </Link>
            <Link to={PATHS.FAQ} className="text-on-ink hover:text-blue-hover">
              {t('nav.help')}
            </Link>
            <button
              type="button"
              className="cursor-pointer border-0 bg-transparent p-0 text-on-ink"
              onClick={toggleLanguage}
            >
              {t('language.switchTo')}
            </button>
          </nav>
        </div>
      </div>
      <header className="border-b border-line bg-surface sticky top-0 z-20">
        <Container className="flex items-center justify-between gap-8 py-3.5 ">
          <Link
            to={PATHS.HOME}
            className="inline-flex items-center gap-2.5"
            aria-label={t('common:app.name')}
          >
            <img src={logo} alt="" className="size-11 object-contain" />
            <span className="text-h3 font-bold tracking-[-0.02em]" aria-hidden="true">
              <span className="text-red">work</span>
              <span className="text-blue">TECH</span>
            </span>
          </Link>

          <nav className="flex items-center gap-1" aria-label={t('common:app.name')}>
            <Link to={PATHS.PRODUCTS} className={LINK}>
              {t('nav.allLaptops')}
            </Link>
            <Link to={PATHS.COMPARE} className={LINK}>
              <Icon name="compare" />
              {t('nav.compare')} <span className={COUNT}>({compareCount})</span>
            </Link>
            <Link to={PATHS.WISHLIST} className={LINK} aria-label={t('nav.wishlist')}>
              <Icon name="heart" />
            </Link>
            <Link
              to={user ? PATHS.ACCOUNT : PATHS.AUTH}
              className={LINK}
              aria-label={user ? t('nav.account') : t('nav.signIn')}
            >
              <Icon name="user" />
            </Link>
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
          </nav>
        </Container>
      </header>
    </>
  );
}

export default Navbar;
