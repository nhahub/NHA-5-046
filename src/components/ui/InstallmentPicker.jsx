import { useTranslation } from 'react-i18next';

import { INSTALLMENT_PLANS } from '../../constants/commerce';
import { formatPrice } from '../../utils/formatPrice';
import { monthlyInstallment } from '../../utils/pricing';

// One bar of plans split by lines; the chosen plan is dark.
const PLAN =
  'flex min-h-13 flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 bg-surface px-1 text-ink focus-visible:-outline-offset-2 aria-pressed:bg-ink aria-pressed:text-surface';

/** Installment plans of a price. value and onChange hold the number of months. */
function InstallmentPicker({ price, value, onChange, plans = INSTALLMENT_PLANS }) {
  const { t, i18n } = useTranslation();

  return (
    <div>
      <div className="mb-2 flex flex-wrap justify-between gap-x-3 gap-y-1 text-caption text-text-muted">
        <span className="font-mono uppercase">{t('installments.title')}</span>
        <span>{t('installments.note')}</span>
      </div>
      <div
        className="flex overflow-hidden rounded-md border border-line-strong"
        role="group"
        aria-label={t('installments.title')}
      >
        {plans.map((months, index) => (
          <button
            key={months}
            type="button"
            className={`${PLAN} ${index === 0 ? 'border-0' : 'border-y-0 border-e-0 border-s border-line-strong'}`}
            aria-pressed={months === value}
            onClick={() => onChange?.(months)}
          >
            <span className="font-mono text-mono-xs">
              {t('installments.plan', { count: months })}
            </span>
            <span className="text-small font-semibold">
              {formatPrice(monthlyInstallment(price, months), i18n.language)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default InstallmentPicker;
