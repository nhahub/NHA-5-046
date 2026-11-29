import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';

import AccountLayout from '../../components/account/AccountLayout';
import CartSummary from '../../components/cart/CartSummary';
import CancelOrder from '../../components/orders/CancelOrder';
import OrderInfo from '../../components/orders/OrderInfo';
import OrderItems from '../../components/orders/OrderItems';
import OrderProgress from '../../components/orders/OrderProgress';
import OrderStatusBadge from '../../components/orders/OrderStatusBadge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import ErrorState from '../../components/ui/ErrorState';
import SectionHeader from '../../components/ui/SectionHeader';
import Skeleton from '../../components/ui/Skeleton';
import { PATHS } from '../../constants/routes';
import { selectCurrentUser } from '../../redux/authSlice';
import api from '../../utils/api';
import { formatDate } from '../../utils/formatDate';

function OrderDetails() {
  const { id } = useParams();
  const { t, i18n } = useTranslation('orders');
  const user = useSelector(selectCurrentUser);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;

    const getOrder = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await api.get(`/orders/${id}`);
        if (!ignore) setOrder(response.data);
      } catch (err) {
        if (ignore) return;
        // 404: nothing has this id, so the page says "not found" instead of showing an error.
        if (err.response?.status === 404) setOrder(null);
        else setError(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    getOrder();
    return () => {
      ignore = true;
    };
  }, [id, reload]);

  const notFound = (
    <EmptyState
      title={t('notFound.title')}
      text={t('notFound.text')}
      action={<Button to={PATHS.ORDERS}>{t('notFound.action')}</Button>}
    />
  );

  return (
    <AccountLayout title={t('number', { id })}>
      {loading ? (
        <Skeleton height={420} radius="var(--radius-lg)" />
      ) : error ? (
        <ErrorState onRetry={() => setReload((count) => count + 1)} />
      ) : !order || order.userId !== user.id ? (
        // Another user's order is "not found" too.
        notFound
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-ui">
            <Link to={PATHS.ORDERS}>{t('allOrders')}</Link>
            <time dateTime={order.createdAt}>{formatDate(order.createdAt, i18n.language)}</time>
            <OrderStatusBadge status={order.status} />
            <CancelOrder order={order} onCancelled={setOrder} />
          </div>
          <OrderProgress status={order.status} />
          <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
            <section className="flex min-w-0 flex-col gap-5">
              <SectionHeader title={t('items')} size="sm" />
              <OrderItems items={order.items} />
              <OrderInfo shipping={order.shipping} payment={order.payment} />
            </section>
            <CartSummary
              totals={{ ...order.totals, products: order.totals.subtotal, warranty: 0 }}
            />
          </div>
        </>
      )}
    </AccountLayout>
  );
}

export default OrderDetails;
