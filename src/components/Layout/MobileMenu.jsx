import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import HeaderSearch from './HeaderSearch';
import Logo from './Logo';
import { CATEGORIES } from '../../constants/categories';
import { categoryPath, PATHS } from '../../constants/routes';
import Drawer from '../ui/Drawer';

// 52px rows split by lines; the chevron points to the end side (flipped in Arabic).
const ROW =
  'flex min-h-13 items-center justify-between gap-3 border-b border-line text-body font-medium text-ink hover:text-blue-hover';
const LABEL = 'mt-6 mb-1 block font-mono text-mono-label text-text-muted uppercase';
const CHEVRON = (
  <span className="text-text-muted rtl:-scale-x-100" aria-hidden="true">
    ›
  </span>
);

/**
 * The phone menu (below 834px) behind the header's menu button: search, the shop categories,
 * and the account links with the language switch. Any link closes it.
 */
function MobileMenu({ open, onClose, user, compareCount }) {
  const { t, i18n } = useTranslation(['layout', 'catalog']);

  const shop = [
    { key: 'all', to: PATHS.PRODUCTS },
    ...CATEGORIES.map(({ key }) => ({ key, to: categoryPath(key) })),
  ];
  const account = [
    user
      ? { key: 'account', to: PATHS.ACCOUNT, label: user.fullName }
      : { key: 'signIn', to: PATHS.AUTH, label: t('nav.signIn') },
    { key: 'orders', to: PATHS.ORDERS, label: t('nav.myOrders') },
    { key: 'wishlist', to: PATHS.WISHLIST, label: t('nav.wishlist') },
    { key: 'compare', to: PATHS.COMPARE, label: t('nav.compareCount', { count: compareCount }) },
    { key: 'track', to: PATHS.ORDERS, label: t('nav.trackOrder') },
    { key: 'help', to: PATHS.FAQ, label: t('nav.help') },
  ];

  return (
    <Drawer open={open} onClose={onClose} side="start" head={<Logo onClick={onClose} />}>
      <div className="mt-4">
        <HeaderSearch id="menu-search" placeholder={t('search.short')} onSearch={onClose} />
      </div>

      <nav aria-label={t('menu.shop')}>
        <span className={LABEL}>{t('menu.shop')}</span>
        <ul className="m-0 list-none p-0">
          {shop.map(({ key, to }) => (
            <li key={key}>
              <Link
                to={to}
                onClick={onClose}
                className={`${ROW} ${key === 'deals' ? 'text-sale hover:text-sale' : ''}`}
              >
                {t(`catalog:categories.${key}`)}
                {CHEVRON}
              </Link>
            </li>
          ))}
          <li>
            <Link to={PATHS.FINDER} onClick={onClose} className={ROW}>
              <span className="inline-flex items-center gap-2">
                <span className="size-2 bg-gold" aria-hidden="true" />
                {t('nav.finder')}
              </span>
              {CHEVRON}
            </Link>
          </li>
        </ul>
      </nav>

      <nav aria-label={t('menu.account')} className="pb-6">
        <span className={LABEL}>{t('menu.account')}</span>
        <ul className="m-0 list-none p-0">
          {account.map(({ key, to, label }) => (
            <li key={key}>
              <Link to={to} onClick={onClose} className={ROW}>
                <bdi>{label}</bdi>
              </Link>
            </li>
          ))}
          <li>
            <button
              type="button"
              className={`${ROW} w-full cursor-pointer border-x-0 border-t-0 bg-transparent p-0 text-start`}
              onClick={() => i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar')}
            >
              {t('language.switchTo')}
            </button>
          </li>
        </ul>
      </nav>
    </Drawer>
  );
}

export default MobileMenu;
