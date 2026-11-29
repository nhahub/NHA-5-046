import { useTranslation } from 'react-i18next';

import { formatPrice } from '../../utils/formatPrice';
import { discountPercent, monthlyInstallment } from '../../utils/pricing';

const NOW_SIZES = {
  sm: 'text-price',
  md: 'text-h3',
  xl: 'text-price-xl tracking-price-xl',
};

/**
 * Price in EGP, the struck old price when discounted, and "or X EGP × months".
 * size: sm (19px, catalog cards) | md (20px, home cards) | xl (32px, product details)
 */
function Price({ value, oldPrice, months, size = 'sm', showVat = false, monthsLabel }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const onSale = discountPercent(value, oldPrice) > 0;
  const nowClasses = ['font-semibold', NOW_SIZES[size], onSale ? 'text-sale' : 'text-ink'].join(
    ' ',
  );

  return (
    <div className="flex flex-col gap-0.5 tabular-nums">
      <div className="flex flex-wrap items-baseline gap-2">
        <span className={nowClasses}>{formatPrice(value, lang)}</span>
        {onSale && <s className="text-price-old text-text-muted">{formatPrice(oldPrice, lang)}</s>}
        {showVat && <span className="text-small text-text-muted">{t('price.vat')}</span>}
      </div>
      {months && (
        <span
          className={size === 'xl' ? 'mt-1 text-ui text-text-body' : 'text-caption text-text-muted'}
        >
          {t('price.or')}{' '}
          <b className="font-semibold text-ink">
            {formatPrice(monthlyInstallment(value, months), lang)}
          </b>{' '}
          × {months}
          {monthsLabel && ` ${monthsLabel}`}
        </span>
      )}
    </div>
  );
}

export default Price;
