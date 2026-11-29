// The switch is a styled checkbox: a grey track with a white knob that moves to the end when on.
const SWITCH =
  "m-0 inline-flex h-6.5 w-11 flex-none cursor-pointer appearance-none rounded-full bg-line-strong p-0.75 before:size-5 before:rounded-full before:bg-surface before:content-[''] checked:justify-end checked:bg-ink disabled:cursor-not-allowed disabled:bg-line";

/** On and off switch with its label, for example "In stock only", and an optional description. */
function Toggle({ id, label, description, checked, onChange, disabled = false }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 text-ui" htmlFor={id}>
      <span>
        {label}
        {description && (
          <span id={`${id}-description`} className="block text-caption text-text-muted">
            {description}
          </span>
        )}
      </span>
      <input
        id={id}
        type="checkbox"
        role="switch"
        className={SWITCH}
        aria-label={label}
        aria-describedby={description ? `${id}-description` : undefined}
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
      />
    </label>
  );
}

export default Toggle;
