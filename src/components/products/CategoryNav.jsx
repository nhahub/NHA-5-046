import { useTranslation } from 'react-i18next';
import { Link, useLocation, useSearchParams } from 'react-router-dom';

import { CATEGORIES } from '../../constants/categories';
import { categoryPath, PATHS } from '../../constants/routes';
import Container from '../ui/Container';

// Store links turn blue on hover; Deals stays red.
const LINK = 'flex h-full items-center aria-[current=page]:shadow-nav';

/** Category row of the store: every link opens the catalog, and the open one is marked. */
function CategoryNav() {
  const { t } = useTranslation('catalog');
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const current = pathname === PATHS.PRODUCTS ? (searchParams.get('category') ?? 'all') : null;

  const links = [
    { key: 'all', to: PATHS.PRODUCTS },
    ...CATEGORIES.map(({ key }) => ({ key, to: categoryPath(key) })),
  ];

  return (
    <nav className="hidden border-b border-line md:block" aria-label={t('categories.label')}>
      <Container className="flex h-12 items-center gap-7 overflow-x-auto text-ui font-medium whitespace-nowrap">
        {links.map(({ key, to }) => (
          <Link
            key={key}
            to={to}
            className={`${LINK} ${key === 'deals' ? 'text-sale hover:text-sale' : 'text-ink hover:text-blue-hover'}`}
            aria-current={key === current ? 'page' : undefined}
          >
            {t(`categories.${key}`)}
          </Link>
        ))}
        <Link to={PATHS.FINDER} className={`${LINK} ms-auto gap-2 text-ink hover:text-blue-hover`}>
          <span className="size-2 bg-gold" aria-hidden="true" />
          {t('categories.finder')}
        </Link>
      </Container>
    </nav>
  );
}

export default CategoryNav;
