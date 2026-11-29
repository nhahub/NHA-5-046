import { useTranslation } from 'react-i18next';

import { MAX_QTY_PER_ITEM } from '../../constants/commerce';

const STEP =
  'h-full w-10 cursor-pointer border-0 bg-transparent text-lead text-ink disabled:cursor-not-allowed disabled:text-disabled';

/** Minus, value, plus, with translated button names. Pass max = min(stock, MAX_QTY_PER_ITEM) (BR-03); it never goes below min. */
function QuantityStepper({ value, onChange, min = 1, max = MAX_QTY_PER_ITEM, size = 'md', label }) {
  const { t } = useTranslation();
  const set = (next) => onChange?.(Math.min(max, Math.max(min, next)));

  return (
    <span
      className={`inline-flex items-center rounded-md border border-line-strong bg-surface ${size === 'lg' ? 'h-13' : 'h-11'}`}
      role="group"
      aria-label={label ?? t('quantity')}
    >
      <button
        type="button"
        className={STEP}
        onClick={() => set(value - 1)}
        disabled={value <= min}
        aria-label={t('actions.decrease')}
      >
        −
      </button>
      <output className="min-w-7 text-center font-mono" aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        className={STEP}
        onClick={() => set(value + 1)}
        disabled={value >= max}
        aria-label={t('actions.increase')}
      >
        +
      </button>
    </span>
  );
}

export default QuantityStepper;
