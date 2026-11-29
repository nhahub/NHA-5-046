import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';

import CompareBar from './CompareBar';
import ProductCard from './ProductCard';
import ProductFilters from './ProductFilters';
import { GridSkeleton, ProductGrid } from './ProductGrid';
import { useCatalogFilters } from '../../hooks/useCatalogFilters';
import { useProductCardActions } from '../../hooks/useProductCardActions';
import api from '../../utils/api';
import { toApiParams } from '../../utils/catalogParams';
import { SORT_KEYS } from '../../utils/filterOptions';
import Button from '../ui/Button';
import Drawer from '../ui/Drawer';
import EmptyState from '../ui/EmptyState';
import ErrorState from '../ui/ErrorState';
import Select from '../ui/Select';

/** The laptops of the current URL with sort, filters and load more. Used by Products and Search. */
function ProductListing({ title, emptyTitle, emptyText, emptyAction }) {
  const { t } = useTranslation('catalog');
  const [searchParams] = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);
  // The filters, sort and page live in the URL: every change of the URL loads the list again.
  const query = searchParams.toString();
  const [products, setProducts] = useState(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);
  const actionsOf = useProductCardActions();
  const {
    filters,
    activeCount,
    setMultiFilter,
    setSingleFilter,
    setPriceRange,
    setSort,
    clearFilters,
    loadMore,
  } = useCatalogFilters();

  useEffect(() => {
    let ignore = false;

    const getProducts = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await api.get('/products', { params: toApiParams(query) });
        if (ignore) return;
        setProducts(response.data);
        // json-server sends the number of all matches in a header, for "SHOWING 9 OF 40".
        setTotal(Number(response.headers['x-total-count'] ?? response.data.length));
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
  }, [query, reload]);

  const filterPanel = (
    <ProductFilters
      filters={filters}
      activeCount={activeCount}
      onMultiChange={setMultiFilter}
      onSingleChange={setSingleFilter}
      onPriceChange={setPriceRange}
      onClearAll={clearFilters}
    />
  );

  return (
    <>
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-title-page leading-title-page font-semibold tracking-title-page">
          {title}
        </h1>

        <div className="flex items-center gap-3">
          <Button variant="outline" className="xl:hidden" onClick={() => setDrawerOpen(true)}>
            {activeCount > 0
              ? t('filters.buttonCount', { count: activeCount })
              : t('filters.title')}
          </Button>
          <Select
            aria-label={t('sort.label')}
            options={SORT_KEYS.map((key) => ({ value: key, label: t(`sort.${key}`) }))}
            value={filters.sort}
            onChange={(event) => setSort(event.target.value)}
          />
        </div>
      </header>

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 xl:grid-cols-[264px_minmax(0,1fr)]">
        <aside className="hidden xl:block" aria-label={t('filters.title')}>
          {filterPanel}
        </aside>

        <div className="min-w-0">
          {/* The old list stays on screen while "Load more" or a new filter loads. */}
          {loading && !products ? (
            <GridSkeleton />
          ) : error ? (
            <ErrorState onRetry={() => setReload((count) => count + 1)} />
          ) : products.length === 0 ? (
            <EmptyState
              title={emptyTitle}
              text={emptyText}
              action={
                <>
                  {emptyAction}
                  {activeCount > 0 && (
                    <Button variant="outline" onClick={clearFilters}>
                      {t('filters.clearAll')}
                    </Button>
                  )}
                </>
              }
            />
          ) : (
            <ProductGrid
              shown={products.length}
              total={total}
              onLoadMore={loadMore}
              isLoadingMore={loading}
            >
              {products.map((product) => (
                <ProductCard key={product.id} product={product} {...actionsOf(product)} />
              ))}
            </ProductGrid>
          )}
        </div>
      </div>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title={t('filters.title')}>
        {filterPanel}
      </Drawer>
      <CompareBar />
    </>
  );
}

export default ProductListing;
