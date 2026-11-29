import { useTranslation } from 'react-i18next';

import { formatPrice } from '../../utils/formatPrice';

// Free shipping in green, a discount in red.
const TONES = { success: 'text-success', sale: 'text-sale' };

/** Totals box of the cart and checkout. totals comes from calcCartTotals; children sit above the rows. */
function CartSummary({ totals, action, note, children }) {
  const { t, i18n } = useTranslation('cart');
  const money = (value) => formatPrice(value, i18n.language);

  const rows = [
    { id: 'subtotal', value: money(totals.products) },
    totals.warranty > 0 && { id: 'warranty', value: money(totals.warranty) },
    totals.discount > 0 && { id: 'discount', value: `−${money(totals.discount)}`, tone: 'sale' },
    totals.shipping > 0
      ? { id: 'shipping', value: money(totals.shipping) }
      : { id: 'shipping', value: t('summary.free'), tone: 'success' },
  ].filter(Boolean);

  return (
    <aside
      className="flex flex-col gap-3.5 rounded-lg border border-ink bg-surface p-6 xl:sticky xl:top-6"
      aria-labelledby="cart-summary-title"
    >
      <h2 id="cart-summary-title" className="text-[18px]">
        {t('summary.title')}
      </h2>
      {children}
      <dl className="flex flex-col gap-2.5 border-t border-line pt-3.5 text-ui">
        {rows.map((row) => (
          <div key={row.id} className="flex justify-between gap-3">
            <dt>{t(`summary.${row.id}`)}</dt>
            <dd className={TONES[row.tone]}>{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex items-baseline justify-between gap-3 border-t border-ink pt-3.5 font-semibold">
        <span>{t('summary.total')}</span>
        <strong className="text-price-total leading-price-total font-semibold">
          {money(totals.total)}
        </strong>
      </div>
      {action}
      {note && <p className="text-caption text-text-muted">{note}</p>}
    </aside>
  );
}

export default CartSummary;
