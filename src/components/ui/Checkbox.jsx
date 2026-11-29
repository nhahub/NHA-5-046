/** Checkbox with its label. `count` shows how many laptops match (filters). */
function Checkbox({ label, count, className, ...rest }) {
  return (
    <label
      className={['flex min-h-7 cursor-pointer items-center gap-2.5 text-ui', className]
        .filter(Boolean)
        .join(' ')}
    >
      <input type="checkbox" className="m-0 size-4.5 flex-none accent-ink" {...rest} />
      <span className="flex-1">{label}</span>
      {count !== undefined && (
        <span className="font-mono text-caption text-text-muted">{count}</span>
      )}
    </label>
  );
}

export default Checkbox;
