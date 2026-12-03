import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import CompareTable from '../../components/compare/CompareTable';
import { specsLine } from '../../components/products/specsLine';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import EmptyState from '../../components/ui/EmptyState';
import ErrorState from '../../components/ui/ErrorState';
import Skeleton from '../../components/ui/Skeleton';
import Toggle from '../../components/ui/Toggle';
import { MAX_COMPARE_ITEMS } from '../../constants/commerce';
import { PATHS } from '../../constants/routes';
import { useAddToCart } from '../../hooks/useAddToCart';
import { removeFromCompare, selectCompareIds } from '../../redux/compareSlice';
import api from '../../utils/api';
import { toCartItem } from '../../utils/cartItem';
import { compareRows } from '../../utils/compareRows';

function Compare() {
  const { t, i18n } = useTranslation(['compare', 'catalog']);
  const dispatch = useDispatch();
  const addToCart = useAddToCart();
  const compareIds = useSelector(selectCompareIds);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);
  const [differencesOnly, setDifferencesOnly] = useState(false);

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

  // In the order they were added; a removed laptop leaves at once, without a new skeleton.
  const shown = compareIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);
  const groups = compareRows(shown, t, i18n.language);
  const rowCount = groups
    .flatMap((group) => group.rows)
    .filter((row) => !differencesOnly || !row.same).length;

  const empty = (
    <EmptyState
      title={t('empty.title')}
      text={t('empty.description')}
      action={<Button to={PATHS.PRODUCTS}>{t('empty.button')}</Button>}
    />
  );

  let content;
  if (compareIds.length === 0) content = empty;
  else if (loading && shown.length < compareIds.length) content = <CompareSkeleton />;
  else if (error) content = <ErrorState onRetry={() => setReload((count) => count + 1)} />;
  else if (shown.length === 0) content = empty;
  else {
    content = (
      <CompareTable
        products={shown}
        groups={groups}
        differencesOnly={differencesOnly}
        onRemove={(id) => dispatch(removeFromCompare(id))}
        onAdd={(product) => addToCart(toCartItem(product, { specsLine: specsLine(product.specs) }))}
      />
    );
  }

  return (
    <Container className="pt-8 pb-16">
      <header className="flex flex-wrap items-end justify-between gap-4 pb-4">
        <div>
          <h1 className="text-title-page leading-title-page font-semibold tracking-title-page">
            {t('title')}
          </h1>
          {shown.length > 0 && (
            <p className="mt-2 font-mono text-mono-label text-text-muted uppercase">
              {t('count', { count: shown.length, max: MAX_COMPARE_ITEMS, rows: rowCount })}
            </p>
          )}
        </div>
        {shown.length > 1 && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="border-s-3 border-blue ps-2 text-small text-text-muted">
              {t('stronger')}
            </span>
            <Toggle
              id="compare-differences"
              label={t('differencesOnly')}
              checked={differencesOnly}
              onChange={setDifferencesOnly}
            />
          </div>
        )}
      </header>
      {content}
    </Container>
  );
}

function CompareSkeleton() {
  return (
    <div className="mt-6 flex flex-col gap-5">
      <Skeleton height={320} />
      <Skeleton height={400} />
    </div>
  );
}

export default Compare;
