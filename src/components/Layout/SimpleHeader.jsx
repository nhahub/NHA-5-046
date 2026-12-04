import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import Logo from './Logo';
import { PATHS } from '../../constants/routes';
import Container from '../ui/Container';
import Icon from '../ui/Icon';

// The column of each page, so the logo lines up with its content.
const WIDTH = { checkout: 'narrow', orderSuccess: 'slim', finder: 'narrow' };

/** The 72px header of Checkout, Order success and the Laptop Finder: logo and one item. */
function SimpleHeader({ page }) {
  const { t } = useTranslation('layout');

  const end = {
    checkout: (
      <span className="inline-flex items-center gap-2 font-mono text-mono-label text-text-body uppercase">
        <Icon name="lock" size={16} strokeWidth={2} />
        {t('simple.secure')}
      </span>
    ),
    orderSuccess: (
      <Link to={PATHS.PRODUCTS} className="text-ui font-semibold">
        {t('simple.continueShopping')}
      </Link>
    ),
    finder: (
      <Link to={PATHS.HOME} className="text-ui font-semibold">
        {t('simple.exit')}
      </Link>
    ),
  }[page];

  return (
    <header className="border-b border-line bg-surface">
      <Container width={WIDTH[page]} className="flex h-18 items-center justify-between gap-6">
        <Logo />
        {page === 'finder' && (
          <span className="hidden items-center gap-2 font-mono text-mono-label text-ink uppercase md:inline-flex">
            <span className="size-2.5 bg-gold" aria-hidden="true" />
            {t('nav.finder')}
          </span>
        )}
        {end}
      </Container>
    </header>
  );
}

export default SimpleHeader;
