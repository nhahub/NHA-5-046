import { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import ProductCard from '../../../../components/products/ProductCard';
import EmptyState from '../../../../components/ui/EmptyState';
import ErrorState from '../../../../components/ui/ErrorState';
import Skeleton from '../../../../components/ui/Skeleton';
import Tabs from '../../../../components/ui/Tabs';
import Title from '../../../../components/ui/Title';
import { CATEGORIES, findCategory } from '../../../../constants/categories';
import { useProductCardActions } from '../../../../hooks/useProductCardActions';
import api from '../../../../utils/api';

const FEATURED_KEYS = ['gaming', 'business', 'ultrabooks'];
const LIMIT = 4;
function SectionTwo() {
  const { t } = useTranslation('home');
  const [activeTab, setActiveTab] = useState('all');
  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);
  const actionsOf = useProductCardActions();

  const tabItems = useMemo(() => {
    const categoryTabs = CATEGORIES.filter((c) => FEATURED_KEYS.includes(c.key)).map((c) => ({
      id: c.key,
      label: t(`catalog:categories.${c.key}`),
    }));

    return [{ id: 'all', label: t('featured.all') }, ...categoryTabs];
  }, [t]);

  useEffect(() => {
    let ignore = false;

    const getFeaturedProducts = async () => {
      setLoading(true);
      setError(false);

      try {
        const categoryParams = activeTab === 'all' ? {} : (findCategory(activeTab)?.params ?? {});

        const response = await api.get('/products', {
          params: {
            ...categoryParams,
            _limit: LIMIT,
          },
        });

        if (ignore) return;
        setProducts(Array.isArray(response.data) ? response.data.slice(0, LIMIT) : []);
      } catch {
        if (!ignore) setError(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    getFeaturedProducts();
    return () => {
      ignore = true;
    };
  }, [activeTab, reload]);

  return (
    <section className="mx-4 my-12 md:mx-10 xl:mx-20 xl:my-18">
      <Tabs
        label={t('featured.tabsLabel')}
        items={tabItems}
        value={activeTab}
        onChange={setActiveTab}
        tabStyle="ml-auto my-3 md:mt-0 md:mb-6 overflow-x-auto max-w-full"
        title={<Title as="h2" title={t('featured.title')} style="text-[24px] md:text-[30px] " />}
      >
        <div className="w-full h-px bg-on-ink-muted my-6"></div>
        {loading && !products ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: LIMIT }).map((_, idx) => (
              <Skeleton key={idx} height={420} radius="var(--radius-lg)" />
            ))}
          </div>
        ) : error ? (
          <ErrorState onRetry={() => setReload((count) => count + 1)} />
        ) : !products || products.length === 0 ? (
          <EmptyState title={t('featured.emptyTitle')} text={t('featured.emptyText')} />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4 ">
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
      </Tabs>
    </section>
  );
}

export default SectionTwo;
