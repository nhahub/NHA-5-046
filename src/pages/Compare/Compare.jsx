import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import EmptyState from '../../components/ui/EmptyState';
import ErrorState from '../../components/ui/ErrorState';
import Skeleton from '../../components/ui/Skeleton';
import { PATHS } from '../../constants/routes';
import { selectCompareIds, clearCompare, removeFromCompare } from '../../redux/compareSlice';
import api from '../../utils/api';

// Every cell: padding, a bottom line, text at the top left; header cells are bold on grey.
const TABLE = [
  'w-full border-collapse text-ui',
  '[&_td]:border-b [&_td]:border-line [&_td]:p-4 [&_td]:text-left [&_td]:align-top max-[769px]:[&_td]:p-2',
  '[&_th]:border-b [&_th]:border-line [&_th]:p-4 [&_th]:text-left [&_th]:align-top max-[769px]:[&_th]:p-2',
  '[&_th]:bg-surface-subtle [&_th]:font-semibold',
].join(' ');

function Compare() {
  const { t } = useTranslation('compare');
  const dispatch = useDispatch();
  const compareIds = useSelector(selectCompareIds);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    // json-server returns every product for an empty id list, so nothing is loaded then.
    if (compareIds.length === 0) return undefined;
    let ignore = false;

    const getProducts = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await api.get('/products', { params: { id: compareIds } });
        if (!ignore) setProducts(response.data);
      } catch {
        if (!ignore) setError(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    getProducts();
    return () => {
      ignore = true;
    };
  }, [compareIds, reload]);

  if (compareIds.length === 0) {
    return (
      <Container className="pt-6 pb-16">
        <Breadcrumbs
          items={[
            { label: t('breadcrumb.home'), to: PATHS.HOME },
            { label: t('breadcrumb.compare') },
          ]}
        />
        <EmptyState
          title={t('empty.title')}
          text={t('empty.description')}
          action={<Button to={PATHS.PRODUCTS}>{t('empty.button')}</Button>}
        />
      </Container>
    );
  }

  const specs = [
    { key: 'cpu', label: t('specs.cpu') },
    { key: 'ram', label: t('specs.ram') },
    { key: 'storage', label: t('specs.storage') },
    { key: 'gpu', label: t('specs.gpu') },
    { key: 'screen', label: t('specs.screen') },
    { key: 'weight', label: t('specs.weight') },
    { key: 'battery', label: t('specs.battery') },
    { key: 'os', label: t('specs.os') },
  ];

  return (
    <Container className="pt-6 pb-16">
      <Breadcrumbs
        items={[
          { label: t('breadcrumb.home'), to: PATHS.HOME },
          { label: t('breadcrumb.compare') },
        ]}
      />

      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pt-6 pb-4">
        <h1 className="text-title-page leading-title-page font-semibold tracking-title-page">
          {t('title')}
        </h1>
        <Button variant="danger" onClick={() => dispatch(clearCompare())}>
          {t('actions.clear')}
        </Button>
      </header>

      {loading ? (
        <CompareSkeleton />
      ) : error ? (
        <ErrorState onRetry={() => setReload((count) => count + 1)} />
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className={TABLE}>
            <thead>
              <tr>
                <th className="sticky left-0 z-1 w-50 bg-surface-subtle">Specification</th>
                {products.map((product) => (
                  <th key={product.id} className="min-w-70 text-center">
                    <Link
                      to={`/products/${product.id}`}
                      className="flex flex-col items-center gap-2 text-ink no-underline hover:text-blue"
                    >
                      <img
                        src={product.images?.[0]}
                        alt={product.name}
                        className="h-22.5 w-30 rounded-md bg-surface-media object-contain max-[769px]:h-15 max-[769px]:w-20"
                      />
                      <span>{product.name}</span>
                    </Link>
                    <span className="font-mono text-mono-label text-text-muted uppercase">
                      {product.brand}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => dispatch(removeFromCompare(product.id))}
                      aria-label={`${t('actions.remove')} ${product.name}`}
                    >
                      {t('actions.remove')}
                    </Button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="sticky left-0 z-1 w-50 bg-surface font-medium text-text-muted">
                  <strong>Price</strong>
                </td>
                {products.map((product) => (
                  <td key={product.id} className="text-center text-price-line font-semibold">
                    {product.price.toLocaleString()} EGP
                  </td>
                ))}
              </tr>
              {specs.map((spec) => (
                <tr key={spec.key}>
                  <td className="sticky left-0 z-1 w-50 bg-surface font-medium text-text-muted">
                    {spec.label}
                  </td>
                  {products.map((product) => (
                    <td key={product.id}>{product.specs?.[spec.key] ?? '-'}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Container>
  );
}

function CompareSkeleton() {
  return (
    <div>
      <Skeleton height={40} />
      <div style={{ marginTop: 20 }}>
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} height={400} />
        ))}
      </div>
    </div>
  );
}

export default Compare;
