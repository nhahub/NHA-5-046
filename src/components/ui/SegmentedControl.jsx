import { useRef } from 'react';

// joined: one bar split by lines. chips: separate outlined buttons that wrap.
const GROUP = {
  joined: 'overflow-hidden rounded-md border border-line-strong',
  chips: 'flex-wrap gap-2',
};

function segmentClasses(variant, active, fullWidth, index) {
  const shape =
    variant === 'chips'
      ? `rounded-sm border ${active ? 'border-ink' : 'border-line-strong'}`
      : index === 0
        ? 'border-0'
        : 'border-y-0 border-e-0 border-s border-line-strong';

  return [
    'cursor-pointer px-3.5 text-small font-medium whitespace-nowrap focus-visible:-outline-offset-2',
    fullWidth ? 'h-11 flex-1' : 'h-9',
    active ? 'bg-ink text-surface' : 'bg-surface text-ink',
    shape,
  ].join(' ');
}

/** One choice from two to five short options. options: [{ value, label, count? }]. variant: joined | chips */
function SegmentedControl({
  options,
  value,
  onChange,
  ariaLabel,
  fullWidth = false,
  variant = 'joined',
}) {
  const buttonsRef = useRef([]);

  const handleKeyDown = (e, index) => {
    const dir = document.dir === 'rtl' ? -1 : 1;
    let next = null;

    if (e.key === 'ArrowRight') next = index + dir;
    if (e.key === 'ArrowLeft') next = index - dir;
    if (next === null) return;

    e.preventDefault();
    const target = (next + options.length) % options.length;
    onChange(options[target].value);
    buttonsRef.current[target]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={[fullWidth || variant === 'chips' ? 'flex' : 'inline-flex', GROUP[variant]].join(
        ' ',
      )}
    >
      {options.map((opt, idx) => {
        const active = opt.value === value;

        return (
          <button
            key={opt.value}
            ref={(el) => (buttonsRef.current[idx] = el)}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            className={segmentClasses(variant, active, fullWidth, idx)}
            onClick={() => onChange(opt.value)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
          >
            {opt.label}
            {opt.count !== undefined && (
              <span className="ms-1 font-mono text-mono-xs">{opt.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default SegmentedControl;
