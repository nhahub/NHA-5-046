import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { PATHS } from '../../constants/routes';
import { formatNumber, formatPrice } from '../../utils/formatPrice';
import ProductImage from '../ui/ProductImage';

// Free delivery in green, a promo in red.
const TONES = { success: 'text-success', sale: 'text-sale' };

/** "Your order" beside every checkout step: the lines, Subtotal, Promo, Delivery and Total. */
function CheckoutOrder({ items, totals }) {
  const { t, i18n } = useTranslation('checkout');
  const lang = i18n.language;

  const rows = [
    { id: 'subtotal', label: t('order.subtotal'), value: formatNumber(totals.subtotal, lang) },
    totals.discount > 0 && {
      id: 'promo',
      label: t('order.promo', { code: totals.promoCode }),
      value: `−${formatNumber(totals.discount, lang)}`,
      tone: 'sale',
    },
    totals.shipping > 0
      ? { id: 'delivery', label: t('order.delivery'), value: formatNumber(totals.shipping, lang) }
      : { id: 'delivery', label: t('order.delivery'), value: t('delivery.free'), tone: 'success' },
  ].filter(Boolean);

  return (
    <aside
      className="flex flex-col gap-4 rounded-lg border border-line bg-surface p-6 xl:sticky xl:top-6"
      aria-labelledby="checkout-order-title"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="checkout-order-title" className="text-[18px] font-semibold">
          {t('order.title')}
        </h2>
        <Link to={PATHS.CART} className="text-small font-semibold">
          {t('actions.editCart')}
        </Link>
      </div>

      <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
        {items.map((item) => (
          <li key={item.key} className="grid grid-cols-[56px_minmax(0,1fr)_auto] items-start gap-3">
            <ProductImage
              src={item.image}
              className="h-10.5 w-14 rounded-md bg-surface-media object-contain p-1"
            />
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-small font-semibold text-ink">
                <bdi>{item.name}</bdi>
              </span>
              <span className="text-caption text-text-muted">
                {item.warrantyDelta > 0 &&
                  `${t('order.warranty', { label: item.options.warranty })} · `}
                {t('order.quantity', { count: item.quantity })}
              </span>
            </div>
            <span className="font-mono text-mono-label text-ink">
              {formatNumber(item.price * item.quantity, lang)}
            </span>
          </li>
        ))}
      </ul>

      <dl className="flex flex-col gap-2 border-t border-line pt-4 text-ui">
        {rows.map((row) => (
          <div key={row.id} className="flex justify-between gap-3">
            <dt>{row.label}</dt>
            <dd className={TONES[row.tone]}>{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex items-baseline justify-between gap-3 border-t border-ink pt-4">
        <span className="font-semibold">{t('order.total')}</span>
        <strong className="text-price-total leading-price-total font-semibold">
          {formatPrice(totals.total, lang)}
        </strong>
      </div>
    </aside>
  );
}

export default CheckoutOrder;
