import { useTranslation } from 'react-i18next';

import { formatNumber, formatPrice } from '../../utils/formatPrice';
import ProductImage from '../ui/ProductImage';

// Free delivery in green, a promo in red.
const TONES = { success: 'text-success', sale: 'text-sale' };

/** Order success: what was bought, the delivery fee and the total paid. */
function SuccessItems({ order }) {
  const { t, i18n } = useTranslation('orderSuccess');
  const lang = i18n.language;
  const { items, totals } = order;
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  const rows = [
    totals.shipping > 0
      ? { id: 'delivery', value: formatNumber(totals.shipping, lang) }
      : { id: 'delivery', value: t('free'), tone: 'success' },
    totals.discount > 0 && {
      id: 'promo',
      value: `−${formatNumber(totals.discount, lang)}`,
      tone: 'sale',
    },
  ].filter(Boolean);

  return (
    <section
      className="flex flex-col rounded-lg border border-line bg-surface p-6"
      aria-labelledby="success-items-title"
    >
      <h2
        id="success-items-title"
        className="border-b border-line pb-3 font-mono text-mono-label font-normal text-text-muted uppercase"
      >
        {t('items', { count })}
      </h2>

      <ul className="m-0 list-none p-0">
        {items.map((item) => (
          <li
            key={[item.productId, ...Object.values(item.options ?? {})].join()}
            className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-3 border-b border-line py-3.5"
          >
            {item.kind === 'accessory' ? (
              <span className="h-12 w-16 rounded-md bg-surface-media" aria-hidden="true" />
            ) : (
              <ProductImage className="h-12 w-16 rounded-md bg-surface-media object-contain p-1" />
            )}
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-ui font-semibold text-ink">
                <bdi>{item.name}</bdi>
              </span>
              <span className="text-small text-text-muted">
                {item.options && <bdi>{`${Object.values(item.options).join(' · ')} · `}</bdi>}
                {t('quantity', { count: item.quantity })}
              </span>
            </div>
            <span className="font-mono text-mono-label text-ink">
              {formatNumber(item.price * item.quantity, lang)}
            </span>
          </li>
        ))}
      </ul>

      <dl className="mt-4 flex flex-col gap-2 text-ui">
        {rows.map((row) => (
          <div key={row.id} className="flex justify-between gap-3">
            <dt>{t(row.id)}</dt>
            <dd className={TONES[row.tone]}>{row.value}</dd>
          </div>
        ))}
        <div className="mt-2 flex items-baseline justify-between gap-3">
          <dt className="font-semibold">{t('totalPaid')}</dt>
          <dd className="text-price-total leading-price-total font-semibold">
            {formatPrice(totals.total, lang)}
          </dd>
        </div>
      </dl>
    </section>
  );
}

export default SuccessItems;
