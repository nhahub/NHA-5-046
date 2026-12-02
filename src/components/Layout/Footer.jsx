import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { PATHS } from '../../constants/routes';
import Container from '../ui/Container';

const LINK = 'text-on-ink hover:text-blue-hover';

/** Compact footer. The full four-column footer of Home and the catalog is added next. */
function Footer() {
  const { t } = useTranslation('layout');

  return (
    <footer className="mt-18 bg-ink text-small text-on-ink">
      <Container className="flex flex-wrap items-center justify-between gap-3 py-6">
        <span>{t('footer.copyright', { year: new Date().getFullYear() })}</span>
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

export default Footer;
