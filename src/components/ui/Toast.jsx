import Icon from './Icon';

// Full width on phones, its own width from the tablet. The motion runs only when the visitor allows it.
const BOX =
  'flex w-full items-center gap-3 rounded-md border border-surface/16 bg-ink px-4.5 py-3 text-ui leading-ui font-medium text-surface shadow-overlay md:w-auto md:max-w-105';
const MARK = 'flex size-5.5 flex-none items-center justify-center rounded-full text-surface';

/**
 * Short confirmation. tone: success (green check) | error (red cross).
 * `exiting` plays the way out just before the provider removes it.
 * Shown through useToast, never rendered directly.
 */
function Toast({ title, tone = 'success', exiting = false }) {
  const isError = tone === 'error';
  const motion = exiting ? 'motion-safe:animate-toast-out' : 'motion-safe:animate-toast-in';

  return (
    <div className={`${BOX} ${motion}`}>
      <span className={`${MARK} ${isError ? 'bg-sale' : 'bg-success'}`} aria-hidden="true">
        <Icon name={isError ? 'close' : 'check'} size={14} strokeWidth={2.5} />
      </span>
      <span className="flex-1">{title}</span>
    </div>
  );
}

export default Toast;
