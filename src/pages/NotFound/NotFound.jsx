import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import Container from '../../components/ui/Container';
import ErrorState from '../../components/ui/ErrorState';
import ProductImage from '../../components/ui/ProductImage';
import SectionHeader from '../../components/ui/SectionHeader';
import Skeleton from '../../components/ui/Skeleton';
import Title from '../../components/ui/Title';
import { PATHS, productPath, searchPath } from '../../constants/routes';
import api from '../../utils/api';
import { formatPrice } from '../../utils/formatPrice';

const LINKS = [
  { key: 'laptops', to: PATHS.PRODUCTS },
  { key: 'finder', to: PATHS.FINDER },
  { key: 'orders', to: PATHS.ORDERS },
  { key: 'help', to: PATHS.FAQ },
];
const POPULAR = { _sort: 'reviewsCount', _order: 'desc', _limit: 3 };
const POPULAR_SKELETONS = ['a', 'b', 'c'];

// The address as typed; a broken %-code would make decodeURI throw, so it is then shown as is.
const readablePath = (pathname) => {
  try {
    return decodeURI(pathname);
  } catch {
    return pathname;
  }
};

// The squared paper behind the laptop drawing (Figma: 32px squares).
const GRID =
  'bg-surface-media bg-[linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] bg-size-[32px_32px]';

/** Not found (Figma 17): what happened and a search, the main sections, and popular laptops. */
function NotFound() {
  const { t, i18n } = useTranslation('notFound');
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;
    const getPopular = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await api.get('/products', { params: POPULAR });
        if (!ignore) setProducts(response.data);
      } catch {
        if (!ignore) setError(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    getPopular();
    return () => {
      ignore = true;
    };
  }, [reload]);

  const search = (event) => {
    event.preventDefault();
    const q = query.trim();
    navigate(q ? searchPath(q) : PATHS.PRODUCTS);
  };

  return (
    <>
      <Container
        as="section"
        className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 pt-16 pb-14 xl:grid-cols-2"
      >
        <div className="flex flex-col gap-5">
          <span className="font-mono text-caption break-all text-text-muted">
            {t('eyebrow')} · <bdi dir="ltr">{readablePath(pathname)}</bdi>
          </span>
          <Title
            as="h1"
            title={t('title')}
            style="m-0 text-h2 leading-display tracking-display xl:text-display"
          />
          <p className="m-0 max-w-120 text-lead leading-lead text-text-body">{t('text')}</p>
          <form
            role="search"
            onSubmit={search}
            className="flex h-13 w-full max-w-130 overflow-hidden rounded-md border border-ink"
          >
            <label htmlFor="not-found-search" className="sr-only">
              {t('search.label')}
            </label>
            <input
              id="not-found-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('search.placeholder')}
              className="min-w-0 flex-1 border-0 bg-surface px-3.5 text-body text-ink placeholder:text-text-muted"
            />
            <button
              type="submit"
              className="flex-none cursor-pointer border-0 bg-blue px-4.5 font-semibold text-on-blue hover:bg-blue-hover"
            >
              {t('search.button')}
            </button>
          </form>
        </div>

        <div
          className={`relative aspect-[5/4] overflow-hidden rounded-lg border border-line ${GRID}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 240 160" className="absolute start-[14%] top-[18%] w-[72%]">
            <rect x="34" y="10" width="172" height="112" rx="6" fill="var(--color-ink)" />
            <rect
              x="40"
              y="16"
              width="160"
              height="100"
              rx="2"
              fill="var(--color-ink)"
              stroke="var(--color-ink-border)"
            />
            <text
              x="120"
              y="76"
              textAnchor="middle"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="30"
              fontWeight="600"
              fill="var(--color-gold)"
            >
              404
            </text>
            <path
              d="M14 124 H226 L218 140 H22 Z"
              fill="var(--color-line)"
              stroke="var(--color-ink)"
              strokeWidth="1.2"
            />
          </svg>
          <span className="absolute end-[5%] top-[10%] flex items-center">
            <span className="size-1.75 rounded-full bg-ink" />
            <span className="h-px w-11 bg-ink" />
            <span className="border border-ink bg-surface px-2 py-1 font-mono text-caption">
              {t('noSignal')}
            </span>
          </span>
        </div>
      </Container>

      <Container as="nav" className="pb-12" aria-label={t('sectionsLabel')}>
        <ul className="m-0 grid list-none grid-cols-2 gap-px border-t border-b border-t-ink border-b-line bg-line p-0 xl:grid-cols-4">
          {LINKS.map(({ key, to }, index) => (
            <li key={key} className="bg-surface">
              <Link
                to={to}
                className={`flex h-full flex-col gap-1.5 py-5 pe-4 text-ink hover:text-blue-hover ${index === 0 ? '' : 'ps-4'}`}
              >
                <span className="font-mono text-caption text-text-muted">0{index + 1}</span>
                <b className="text-lead font-semibold">{t(`links.${key}.title`)}</b>
                <span className="text-small text-text-muted">{t(`links.${key}.text`)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      <Container as="section" className="pb-4">
        <SectionHeader title={t('popular.title')} />
        {loading && (
          <div className="grid grid-cols-1 gap-4 pt-5 md:grid-cols-2 xl:grid-cols-3">
            {POPULAR_SKELETONS.map((key) => (
              <Skeleton key={key} height={102} radius={8} />
            ))}
          </div>
        )}
        {!loading && error && (
          <ErrorState text={t('popular.error')} onRetry={() => setReload((n) => n + 1)} />
        )}
        {!loading && !error && products.length > 0 && (
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 pt-5 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <li key={product.id}>
                <Link
                  to={productPath(product.id)}
                  className="flex items-center gap-4 rounded-lg border border-line p-3.5 text-ink hover:border-line-strong hover:text-ink"
                >
                  <span className="flex h-18 w-24 flex-none items-center justify-center rounded-md bg-surface-media">
                    <ProductImage
                      src={product.images?.[0]}
                      className="h-16 w-[82%] object-contain"
                    />
                  </span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="font-mono text-mono-xs text-text-muted uppercase">
                      {product.brand}
                    </span>
                    <b className="font-semibold">{product.name}</b>
                    <span className="font-semibold">
                      {formatPrice(product.price, i18n.language)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  );
}

export default NotFound;
