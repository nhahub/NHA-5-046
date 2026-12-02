import { useTranslation } from 'react-i18next';

// Small screens show only the numbers; the labels stay for screen readers.
const LABEL =
  'absolute size-px overflow-hidden text-ui font-semibold whitespace-nowrap [clip-path:inset(50%)] md:static md:size-auto md:overflow-visible md:[clip-path:none]';
import Icon from './Icon';

/** Checkout progress. steps: translated labels; current is 0-based. */
function CheckoutStepper({ steps, current = 0, label }) {
  const { t } = useTranslation();

  return (
    <ol
      className="m-0 flex list-none overflow-hidden rounded-lg border border-line bg-surface p-0"
      aria-label={label ?? t('checkoutSteps')}
    >
      {steps.map((step, index) => {
        const isDone = index < current;
        const isCurrent = index === current;
        const color = isCurrent ? 'bg-ink text-surface' : isDone ? 'text-ink' : 'text-text-muted';
        return (
          <li
            key={step}
            className={[
              'relative flex flex-1 items-center justify-center gap-2.5 px-4 py-3.5 md:justify-start',
              color,
              index > 0 && 'border-s border-line',
            ]
              .filter(Boolean)
              .join(' ')}
            aria-current={isCurrent ? 'step' : undefined}
          >
            <span
              className={`flex size-6.5 flex-none items-center justify-center rounded-full border font-mono text-mono-label ${isDone ? 'border-success bg-success text-surface' : 'border-current'}`}
            >
              {isDone ? (
                <Icon name="check" size={14} strokeWidth={2.4} label={t('status.done')} />
              ) : (
                index + 1
              )}
            </span>
            <span className={LABEL}>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default CheckoutStepper;
