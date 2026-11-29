/**
 * A data view that loaded and has nothing: empty cart, no results, no orders.
 * Title says what is empty, text says what to do, one action.
 */
function EmptyState({ eyebrow, title, text, action, tone, role }) {
  return (
    <div className="flex flex-col items-start gap-3 border-t border-ink py-10" role={role}>
      {eyebrow && (
        <span
          className={`font-mono text-mono-label uppercase ${tone === 'error' ? 'text-sale' : 'text-text-muted'}`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="text-[22px]">{title}</h2>
      {text && <p className="max-w-120 text-text-body">{text}</p>}
      {action}
    </div>
  );
}

export default EmptyState;
