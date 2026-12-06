import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import Logo from './Logo';
import { categoryPath, PATHS } from '../../constants/routes';
import { selectCurrentUser } from '../../redux/authSlice';
import Container from '../ui/Container';

const LINK = 'text-on-ink hover:text-blue-hover';
const TITLE = 'mb-3 font-mono text-mono-label font-semibold text-surface uppercase';

/**
 * The store footer. variant: full (4 columns: Home and the catalog) | compact (one row) |
 * simple (white row under Checkout and Order success). The Finder has none.
 */
function Footer({ variant = 'compact' }) {
  const { t, i18n } = useTranslation('layout');
  const user = useSelector(selectCurrentUser);
  const copyright = t('footer.copyright', { year: new Date().getFullYear() });

  if (variant === 'simple') {
    return (
      <footer className="border-t border-line bg-surface text-small text-text-body">
        <Container
          width="narrow"
          className="flex flex-wrap items-center justify-between gap-3 py-5"
        >
          <span>{t('footer.demo', { year: new Date().getFullYear() })}</span>
          <nav className="flex gap-5" aria-label={t('nav.help')}>
            <Link to={`${PATHS.POLICIES}?tab=returns`}>{t('simple.returns')}</Link>
            <Link to={PATHS.CONTACT}>{t('simple.needHelp')}</Link>
          </nav>
        </Container>
      </footer>
    );
  }

  if (variant === 'compact') {
    return (
      <footer className="mt-18 bg-ink text-small text-on-ink">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-6">
          <span>{copyright}</span>
          <nav className="flex flex-wrap gap-5" aria-label={t('nav.help')}>
            <Link to={PATHS.POLICIES} className={LINK}>
              {t('nav.policies')}
            </Link>
            <Link to={PATHS.FAQ} className={LINK}>
              {t('nav.faq')}
            </Link>
            <Link to={PATHS.CONTACT} className={LINK}>
              {t('nav.contact')}
            </Link>
            <Link to={PATHS.ABOUT} className={LINK}>
              {t('nav.about')}
            </Link>
          </nav>
        </Container>
      </footer>
    );
  }

  const columns = [
    {
      key: 'shop',
      links: [
        { label: t('nav.allLaptops'), to: PATHS.PRODUCTS },
        { label: t('nav.deals'), to: categoryPath('deals') },
        { label: t('nav.finder'), to: PATHS.FINDER },
        { label: t('nav.compare'), to: PATHS.COMPARE },
      ],
    },
    {
      key: 'account',
      links: [
        user
          ? { label: t('nav.account'), to: PATHS.ACCOUNT }
          : { label: t('nav.signIn'), to: PATHS.AUTH },
        { label: t('nav.myOrders'), to: PATHS.ORDERS },
        { label: t('nav.wishlist'), to: PATHS.WISHLIST },
        { label: t('nav.accountDetails'), to: PATHS.ACCOUNT },
      ],
    },
    {
      key: 'help',
      links: [
        { label: t('nav.shippingReturns'), to: PATHS.POLICIES },
        { label: t('nav.warranty'), to: `${PATHS.POLICIES}?tab=warranty` },
        { label: t('nav.faq'), to: PATHS.FAQ },
        { label: t('nav.contact'), to: PATHS.CONTACT },
        { label: t('nav.aboutUs'), to: PATHS.ABOUT },
      ],
    },
  ];

  return (
    <footer className="mt-18 bg-ink text-ui text-on-ink">
      {/* 2 columns up to the desktop, then brand + 3 link columns. */}
      <Container className="grid grid-cols-2 gap-x-6 gap-y-10 pt-14 pb-10 xl:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Logo onInk />
          <p>{t('footer.tagline')}</p>
          <p className="font-mono text-mono-label leading-[1.4] uppercase">{t('footer.payment')}</p>
        </div>
        {columns.map((column) => (
          <nav key={column.key} aria-labelledby={`footer-${column.key}`}>
            <h2 id={`footer-${column.key}`} className={TITLE}>
              {t(`footer.${column.key}`)}
            </h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className={LINK}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <div className="border-t border-ink-line">
        <Container className="flex flex-wrap items-center justify-between gap-2 py-5 text-small">
          <span>{copyright}</span>
          <span className="font-mono text-mono-label uppercase">
            {t('footer.currency')} · {i18n.language === 'ar' ? 'AR' : 'EN'}
          </span>
        </Container>
      </div>
    </footer>
  );
}

export default Footer;
