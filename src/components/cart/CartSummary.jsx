import { useTranslation } from 'react-i18next';

import { formatNumber, formatPrice } from '../../utils/formatPrice';
import { monthlyInstallment } from '../../utils/pricing';
import Icon from '../ui/Icon';

// Free delivery in green, a discount in red.
const TONES = { success: 'text-success', sale: 'text-sale' };

/**
 * Totals box of the cart (Figma) and of Order details. totals comes from calcCartTotals.
 * plain: the rows show bare numbers in mono (the cart). children (the promo field) sit under the
 * rows; months adds "or X EGP × N months" under the total; note and methods close the box.
 */
function CartSummary({ totals, action, note, methods, months, plain = false, children }) {
  const { t, i18n } = useTranslation(['cart', 'common']);
  const lang = i18n.language;
  const money = (value) => (plain ? formatNumber(value, lang) : formatPrice(value, lang));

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
      className="flex flex-col gap-4 rounded-lg border border-ink bg-surface p-6 xl:sticky xl:top-6"
      aria-labelledby="cart-summary-title"
    >
      <h2 id="cart-summary-title" className="text-[18px] font-semibold">
        {t('summary.title')}
      </h2>
      <dl className="flex flex-col gap-2.5 text-ui">
        {rows.map((row) => (
          <div key={row.id} className="flex justify-between gap-3">
            <dt>{t(`summary.${row.id}`)}</dt>
            <dd className={`${plain ? 'font-mono uppercase' : ''} ${TONES[row.tone] ?? ''}`}>
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
      {children}
      <div className="flex flex-col gap-1 border-t border-line pt-4">
        <div className="flex items-baseline justify-between gap-3 font-semibold">
          <span>{t('summary.total')}</span>
          <strong className="text-price-total leading-price-total font-semibold">
            {formatPrice(totals.total, lang)}
          </strong>
        </div>
        {months && (
          <span className="text-end text-small text-text-muted">
            {t('common:price.or')} {formatPrice(monthlyInstallment(totals.total, months), lang)} ×{' '}
            {formatNumber(months, lang)} {t('common:price.months')}
          </span>
        )}
      </div>
      {action}
      {note && (
        <p className="m-0 flex items-center gap-2 text-caption text-text-muted">
          <Icon name="lock" size={14} />
          {note}
        </p>
      )}
      {methods && (
        <p className="m-0 border-t border-line pt-3.5 font-mono text-mono-xs text-text-muted uppercase">
          {methods}
        </p>
      )}
    </aside>
  );
}

export default CartSummary;
