import { useId } from 'react';

// The chosen tile gets a dark ring; the hidden radio shows its focus ring on the tile.
const CARD =
  'relative flex min-h-14 cursor-pointer items-center justify-between gap-2 rounded-md border border-line bg-surface px-3 py-2.5 has-[input:checked]:border-ink has-[input:checked]:shadow-selected has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-blue';

/** Two-column option tiles (memory, storage). options: [{ value, label, aside? }] */
function OptionCards({ legend, options = [], value, onChange, name }) {
  const autoName = useId();

  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="mb-2 p-0 font-mono text-mono-label text-text-muted uppercase">
        {legend}
      </legend>
      <div className="grid grid-cols-2 gap-2">
        {options.map((option) => (
          <label key={option.value} className={CARD}>
            <input
              type="radio"
              className="visually-hidden"
              name={name ?? autoName}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange?.(option.value)}
            />
            <span className="text-ui font-semibold">
              <bdi>{option.label}</bdi>
            </span>
            {option.aside && (
              <span className="font-mono text-mono-label text-text-muted">{option.aside}</span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default OptionCards;
