import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import styles from './Toast.module.css';
import { ToastContext } from './useToast';

import Toast from '.';

/** Holds the live region of the toasts. A new toast replaces the one on screen. */
function ToastProvider({ children, duration = 3500 }) {
  const [toast, setToast] = useState(null);
  const [isExiting, setIsExiting] = useState(false);
  const timerRef = useRef(null);
  const dismissTimerRef = useRef(null);

  const show = useCallback(
    ({ title, tone = 'success' }) => {
      clearTimeout(timerRef.current);
      clearTimeout(dismissTimerRef.current);
      setIsExiting(false);
      setToast({ title, tone });

      timerRef.current = setTimeout(
        () => {
          setIsExiting(true);
        },
        Math.max(0, duration - 250),
      );

      dismissTimerRef.current = setTimeout(() => {
        setToast(null);
        setIsExiting(false);
      }, duration);
    },
    [duration],
  );

  const context = useMemo(() => ({ show }), [show]);

  useEffect(
    () => () => {
      clearTimeout(timerRef.current);
      clearTimeout(dismissTimerRef.current);
    },
    [],
  );

  return (
    <ToastContext.Provider value={context}>
      {children}
      <div className={styles.region} role="status">
        {toast && <Toast title={toast.title} tone={toast.tone} isExiting={isExiting} />}
      </div>
    </ToastContext.Provider>
  );
}

export default ToastProvider;
