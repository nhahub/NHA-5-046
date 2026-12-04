import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import logo from '../../assets/worktech-logo.png';
import { PATHS, categoryPath } from '../../constants/routes';
import Container from '../ui/Container';

const LINK = 'text-on-ink hover:text-blue-hover';
const DEALS_LINK = categoryPath('deals');

/** Compact footer. The full four-column footer of Home and the catalog is added next. */
function Footer() {
  const { t } = useTranslation('layout');

  return (
    <footer className="mt-18 bg-ink text-small text-on-ink">
      <Container className="flex-col flex-wrap items-center justify-between gap-5 py-6">
        <div className="grid grid-cols-1 justify-items-center gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-4 lg:gap-30 mb-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <img src={logo} alt={t('logo.alt')} className="size-12" />
              <h5 className="text-[18px] font-bold text-surface">WorkTECH</h5>
            </div>
            <p className="text-on-ink text-ui font-arabic">Better Tech. Brighter Future.</p>
            <p className="text-on-ink text-ui ">PAYMENT · VISA · MASTERCARD ·</p>
            <p className="text-on-ink text-ui "> INSTALLMENTS ·</p>
            <p className="text-on-ink text-ui ">CASH ON DELIVERY</p>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-[12px] text-surface mb-3 mt-2">SHOP</h4>
            <Link to={PATHS.PRODUCTS} className={LINK}>
              All Laptops
            </Link>
            <Link to={DEALS_LINK} className={LINK}>
              Deals
            </Link>
            <Link to={PATHS.FINDER} className={LINK}>
              Laptop Finder
            </Link>
            <Link to={PATHS.COMPARE} className={LINK}>
              Compare
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-[12px] text-surface mb-3 mt-2">ACCOUNT</h4>
            <Link to={PATHS.AUTH} className={LINK}>
              Sign in
            </Link>
            <Link to={PATHS.ORDERS} className={LINK}>
              My Orders
            </Link>
            <Link to={PATHS.WISHLIST} className={LINK}>
              {t('nav.wishlist')}
            </Link>
            <Link to={PATHS.ACCOUNT} className={LINK}>
              Account Details
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-[12px] text-surface mb-3 mt-2">{t('nav.help')}</h4>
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
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 md:flex-row md:gap-6 border-t border-ink-border pt-6">
          <span className="px-3">{t('footer.copyright', { year: new Date().getFullYear() })}</span>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
