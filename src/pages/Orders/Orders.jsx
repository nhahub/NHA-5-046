import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';

import AccountLayout from '../../components/account/AccountLayout';
import OrderCard from '../../components/orders/OrderCard';
import OrderFilters from '../../components/orders/OrderFilters';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import ErrorState from '../../components/ui/ErrorState';
import Skeleton from '../../components/ui/Skeleton';
import { PATHS } from '../../constants/routes';
import { selectCurrentUser } from '../../redux/authSlice';
import api from '../../utils/api';
import { filterOrders } from '../../utils/orders';

function OrdersSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true">
      {[1, 2, 3].map((key) => (
        <Skeleton key={key} height={120} radius="var(--radius-lg)" />
      ))}
    </div>
  );
}

/** The filter and the search live in the URL. The typed text is kept here too, so fast typing is not lost. */
function OrderList({ orders }) {
  const { t } = useTranslation('orders');
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = searchParams.get('status') ?? 'all';
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const shown = filterOrders(orders, { filter, query });

  const setParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };

  const handleQueryChange = (value) => {
    setQuery(value);
    setParam('q', value);
  };

  const handleClear = () => {
    setQuery('');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="flex flex-col gap-4">
      <OrderFilters
        orders={orders}
        filter={filter}
        query={query}
        onFilterChange={(value) => setParam('status', value === 'all' ? '' : value)}
        onQueryChange={handleQueryChange}
      />
      <p className="font-mono text-mono-label text-text-muted uppercase" role="status">
        {t('shown', { shown: shown.length, total: orders.length })}
      </p>
      {shown.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
      {shown.length === 0 && (
        <EmptyState
          title={t('noResults.title')}
          text={t('noResults.text')}
          action={
            <Button variant="outline" onClick={handleClear}>
              {t('noResults.action')}
            </Button>
          }
        />
      )}
    </div>
  );
}

function Orders() {
  const { t } = useTranslation('orders');
  const user = useSelector(selectCurrentUser);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;

    const getOrders = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await api.get('/orders', {
          params: { userId: user.id, _sort: 'createdAt', _order: 'desc' },
        });
        if (!ignore) setOrders(response.data);
      } catch {
        if (!ignore) setError(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    getOrders();
    return () => {
      ignore = true;
    };
  }, [user.id, reload]);

  return (
    <AccountLayout title={t('title')}>
      {loading ? (
        <OrdersSkeleton />
      ) : error ? (
        <ErrorState onRetry={() => setReload((count) => count + 1)} />
      ) : orders.length === 0 ? (
        <EmptyState
          title={t('empty.title')}
          text={t('empty.text')}
          action={<Button to={PATHS.PRODUCTS}>{t('empty.action')}</Button>}
        />
      ) : (
        <OrderList orders={orders} />
      )}
    </AccountLayout>
  );
}

export default Orders;
