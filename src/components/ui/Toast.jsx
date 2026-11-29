/** Short confirmation. tone: success | error. Shown through useToast, never rendered directly. */
function Toast({ title, tone = 'success' }) {
  return (
    <div className="flex max-w-105 items-center gap-3 rounded-md bg-ink px-4 py-3 text-ui text-surface shadow-overlay">
      <span
        className={`size-2 flex-none ${tone === 'error' ? 'bg-sale' : 'bg-gold'}`}
        aria-hidden="true"
      />
      {title}
    </div>
  );
}

export default Toast;
