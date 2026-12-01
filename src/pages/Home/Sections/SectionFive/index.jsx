import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import ProductCard from '../../../../components/products/ProductCard';
import EmptyState from '../../../../components/ui/EmptyState';
import ErrorState from '../../../../components/ui/ErrorState';
import Skeleton from '../../../../components/ui/Skeleton';
import { useProductCardActions } from '../../../../hooks/useProductCardActions';
import api from '../../../../utils/api';
function SectionFive() {
  const LIMIT = 4;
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
        const response = await api.get('/products');

        if (ignore) return;

        const deals = Array.isArray(response.data)
          ? response.data.filter(
              (product) => product.oldPrice && Number(product.oldPrice) > Number(product.price),
            )
          : [];

        setProducts(deals.slice(0, LIMIT));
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
    <section className="mx-20 mb-20">
      <div className="mb-6"></div>

      {loading && !products ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4">
          {Array.from({ length: LIMIT }).map((_, idx) => (
            <Skeleton key={idx} className="h-[420px] w-full rounded-lg" />
          ))}
        </div>
      ) : error ? (
        <ErrorState onRetry={() => setReload((count) => count + 1)} />
      ) : !products || products.length === 0 ? (
        <EmptyState
          title={t('deals.emptyTitle', 'No deals available')}
          text={t('deals.emptyText', 'Check back later for special offers.')}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4">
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
    </section>
  );
}

export default SectionFive;
