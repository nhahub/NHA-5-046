/**
 * Label above, control, then the error (or the hint). Used by Input and Select.
 * action: an optional link at the end of the label row ("Forgot password?").
 */
function Field({ id, label, optionalText, hint, error, action, className, children }) {
  const labelElement = label && (
    <label className="text-small font-medium text-text" htmlFor={id}>
      {label}
      {optionalText && <span className="font-normal text-text-muted"> {optionalText}</span>}
    </label>
  );

  return (
    <div className={['flex min-w-0 flex-col gap-1.5', className].filter(Boolean).join(' ')}>
      {action ? (
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          {labelElement}
          {action}
        </div>
      ) : (
        labelElement
      )}
      {children}
      {error ? (
        <span id={`${id}-error`} className="text-caption font-medium text-sale">
          {error}
        </span>
      ) : (
        hint && (
          <span id={`${id}-hint`} className="text-caption text-text-muted">
            {hint}
          </span>
        )
      )}
    </div>
  );
}

export default Field;
