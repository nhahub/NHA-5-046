import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import ProductCard from '../../../../components/products/ProductCard';
import Container from '../../../../components/ui/Container';
import EmptyState from '../../../../components/ui/EmptyState';
import ErrorState from '../../../../components/ui/ErrorState';
import Skeleton from '../../../../components/ui/Skeleton';
import { findCategory } from '../../../../constants/categories';
import { useProductCardActions } from '../../../../hooks/useProductCardActions';
import api from '../../../../utils/api';

const LIMIT = 4;
// Gaming laptops on sale: the gaming and deals categories together.
const DEAL_PARAMS = { ...findCategory('gaming').params, ...findCategory('deals').params };

/** The Gaming week deals under the banner of SectionFour. */
function SectionFive() {
  const { t } = useTranslation('home');
  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);
  const actionsOf = useProductCardActions();

  useEffect(() => {
    let ignore = false;

    const getDeals = async () => {
      setLoading(true);
      setError(false);

      try {
        const response = await api.get('/products', {
          params: { ...DEAL_PARAMS, _limit: LIMIT },
        });

        if (ignore) return;
        setProducts(Array.isArray(response.data) ? response.data.slice(0, LIMIT) : []);
      } catch {
        if (!ignore) setError(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    getDeals();

    return () => {
      ignore = true;
    };
  }, [reload]);

  return (
    <Container as="section" className="mt-4 mb-[72px]" aria-label={t('deals.label')}>
      {loading && !products ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: LIMIT }).map((_, idx) => (
            <Skeleton key={idx} height={420} radius="var(--radius-lg)" />
          ))}
        </div>
      ) : error ? (
        <ErrorState onRetry={() => setReload((count) => count + 1)} />
      ) : !products || products.length === 0 ? (
        <EmptyState title={t('deals.emptyTitle')} text={t('deals.emptyText')} />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="home"
              {...actionsOf(product)}
            />
          ))}
        </div>
      )}
    </Container>
  );
}

export default SectionFive;
