import { useId } from 'react';

// stacked: rows inside one box. cards: separate boxes; the chosen one gets a dark ring.
const LIST = {
  stacked: 'flex flex-col overflow-hidden rounded-md border border-line',
  cards: 'flex flex-col gap-2',
};

const CHOICE = {
  stacked: 'px-3 py-2.5 has-[input:checked]:bg-surface-subtle',
  cards:
    'rounded-md border border-line p-3.5 has-[input:checked]:border-ink has-[input:checked]:shadow-selected',
};

/**
 * Radios, or checkboxes with `multiple`, where the whole row is the target.
 * options: [{ value, label, description?, aside?, disabled? }]. variant: stacked | cards
 * Leave `legend` out inside a FilterGroup, which already names the group.
 */
function ChoiceList({
  legend,
  options = [],
  value,
  onChange,
  multiple = false,
  name,
  variant = 'stacked',
}) {
  const autoName = useId();
  const isChecked = (option) => (multiple ? value.includes(option) : value === option);

  const handleChange = (option) => {
    if (!multiple) onChange?.(option);
    else if (value.includes(option)) onChange?.(value.filter((item) => item !== option));
    else onChange?.([...value, option]);
  };

  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      {legend && (
        <legend className="mb-2 p-0 font-mono text-mono-label text-text-muted uppercase">
          {legend}
        </legend>
      )}
      <div className={LIST[variant]}>
        {options.map((option, index) => (
          <label
            key={option.value}
            className={[
              'flex min-h-13 cursor-pointer items-center gap-3 bg-surface has-[input:disabled]:cursor-not-allowed has-[input:disabled]:text-disabled',
              CHOICE[variant],
              variant === 'stacked' && index > 0 && 'border-t border-line',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <input
              type={multiple ? 'checkbox' : 'radio'}
              name={name ?? autoName}
              value={option.value}
              checked={isChecked(option.value)}
              disabled={option.disabled}
              onChange={() => handleChange(option.value)}
              className="m-0 size-4.5 flex-none accent-ink"
            />
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="text-ui font-semibold">
                <bdi>{option.label}</bdi>
              </span>
              {option.description && (
                <span className="text-caption text-text-muted">{option.description}</span>
              )}
            </span>
            {option.aside && (
              <span className="font-mono text-mono-label font-semibold">{option.aside}</span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default ChoiceList;
