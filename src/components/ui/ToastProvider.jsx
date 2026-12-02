import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import Toast from './Toast';
import { ToastContext } from '../../hooks/useToast';

// How long the way out lasts (toast-out in index.css is 0.2s).
const EXIT_MS = 250;

// Bottom of the screen, centred on phones and at the end from the tablet. While the compare bar is
// open it sits above it: the bar sets --compare-bar-height.
const REGION =
  'pointer-events-none fixed inset-x-4 bottom-[calc(var(--compare-bar-height,0px)+1rem)] z-60 flex justify-center md:inset-x-6 md:bottom-[calc(var(--compare-bar-height,0px)+1.5rem)] md:justify-end';

/** Holds the live region of the toasts. A new toast replaces the one on screen. */
function ToastProvider({ children, duration = 3500 }) {
  const [toast, setToast] = useState(null);
  const [exiting, setExiting] = useState(false);
  const timersRef = useRef([]);
  const countRef = useRef(0);

  const show = useCallback(
    ({ title, tone = 'success' }) => {
      timersRef.current.forEach(clearTimeout);
      countRef.current += 1;
      setExiting(false);
      // A new id restarts the way in when a toast replaces another one.
      setToast({ id: countRef.current, title, tone });
      timersRef.current = [
        setTimeout(() => setExiting(true), Math.max(0, duration - EXIT_MS)),
        setTimeout(() => setToast(null), duration),
      ];
    },
    [duration],
  );
  const context = useMemo(() => ({ show }), [show]);

  useEffect(() => () => timersRef.current.forEach(clearTimeout), []);

  return (
    <ToastContext.Provider value={context}>
      {children}
      <div className={REGION} role="status">
        {toast && <Toast key={toast.id} title={toast.title} tone={toast.tone} exiting={exiting} />}
      </div>
    </ToastContext.Provider>
  );
}

export default ToastProvider;
