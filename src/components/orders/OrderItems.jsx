import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { productPath } from '../../constants/routes';
import { formatPrice } from '../../utils/formatPrice';

/** What was bought. Accessories have no page of their own, so only laptops are links. */
function OrderItems({ items }) {
  const { t, i18n } = useTranslation('orders');
  const money = (value) => formatPrice(value, i18n.language);

  return (
    <ul className="m-0 list-none p-0">
      {items.map((item) => (
        <li
          key={[item.productId, ...Object.values(item.options ?? {})].join()}
          className="flex justify-between gap-4 border-b border-line py-4 first:pt-0"
        >
          <div className="flex min-w-0 flex-col gap-1">
            {item.kind === 'accessory' ? (
              <span className="font-semibold text-ink">
                <bdi>{item.name}</bdi>
              </span>
            ) : (
              <Link
                to={productPath(item.productId)}
                className="font-semibold text-ink hover:text-blue-hover"
              >
                <bdi>{item.name}</bdi>
              </Link>
            )}
            {item.options && (
              <span className="font-mono text-mono-label text-text-muted">
                <bdi>{Object.values(item.options).join(' · ')}</bdi>
              </span>
            )}
            <span className="text-small">{t('quantity', { count: item.quantity })}</span>
          </div>
          <div className="flex flex-none flex-col gap-1 text-end">
            <strong>{money(item.price * item.quantity)}</strong>
            {item.quantity > 1 && (
              <span className="font-mono text-mono-label text-text-muted">
                {t('each', { price: money(item.price) })}
              </span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default OrderItems;
