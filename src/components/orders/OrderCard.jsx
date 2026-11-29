import { useTranslation } from 'react-i18next';

import OrderStatusBadge from './OrderStatusBadge';
import { orderPath } from '../../constants/routes';
import { formatDate } from '../../utils/formatDate';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../ui/Button';

/** One order of My orders. */
function OrderCard({ order }) {
  const { t, i18n } = useTranslation('orders');

  return (
    <article
      className="overflow-hidden rounded-lg border border-line"
      aria-label={t('number', { id: order.id })}
    >
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2 bg-surface-subtle px-4 py-3 text-small text-text-muted">
        <span className="font-mono font-semibold text-ink">{order.id}</span>
        <time dateTime={order.createdAt}>{formatDate(order.createdAt, i18n.language)}</time>
        <OrderStatusBadge status={order.status} />
        <strong className="basis-full text-ink md:ms-auto md:basis-auto">
          {formatPrice(order.totals.total, i18n.language)}
        </strong>
      </header>
      <div className="flex flex-wrap items-center justify-between gap-4 p-4">
        <ul className="m-0 flex flex-[1_1_240px] list-none flex-col gap-1 p-0 text-ui">
          {order.items.map((item) => (
            <li key={item.productId}>
              <bdi>{item.name}</bdi> × {item.quantity}
            </li>
          ))}
        </ul>
        <Button
          to={orderPath(order.id)}
          variant="outline"
          size="sm"
          className="w-full md:w-auto"
          aria-label={t('viewOrder', { id: order.id })}
        >
          {t('details')}
        </Button>
      </div>
    </article>
  );
}

export default OrderCard;
