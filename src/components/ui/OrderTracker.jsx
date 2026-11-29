import { useTranslation } from 'react-i18next';

// A line per step, down the side on phones and across the top from the tablet width.
const STEP =
  'flex flex-col gap-0.5 border-s-2 pb-4.5 ps-4 md:border-s-0 md:border-t-3 md:pt-3.5 md:pe-4 md:pb-0 md:ps-0';

function statusColor(isDone, isCurrent) {
  if (isDone) return 'text-success';
  if (isCurrent) return 'text-blue';
  return 'text-text-muted';
}

/**
 * Delivery steps of an order. steps: [{ status, title, note? }], translated by the caller.
 * current is ORDER_STEP_INDEX[status]; `complete` marks the last step as done.
 * A cancelled order (current -1) has no tracker: show its Badge instead.
 */
function OrderTracker({ steps, current = 0, complete = false, label }) {
  const { t } = useTranslation();
  if (current < 0) return null;

  return (
    <ol
      className="m-0 grid list-none grid-cols-1 p-0 md:grid-cols-4"
      aria-label={label ?? t('orderProgress')}
    >
      {steps.map((step, index) => {
        const isDone = index < current || (complete && index === current);
        const isCurrent = index === current && !isDone;
        return (
          <li
            key={step.title}
            className={`${STEP} ${isDone ? 'border-ink' : 'border-line'}`}
            aria-current={isCurrent ? 'step' : undefined}
          >
            <span className={`font-mono text-mono-xs uppercase ${statusColor(isDone, isCurrent)}`}>
              {step.status}
            </span>
            <span className="mt-0.5 text-ui font-semibold">{step.title}</span>
            {step.note && <span className="text-small text-text-muted">{step.note}</span>}
          </li>
        );
      })}
    </ol>
  );
}

export default OrderTracker;
