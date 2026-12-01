import { createContext, useContext } from 'react';

export const ToastContext = createContext(null);

const fallback = { show: () => {} };

/** const toast = useToast(); toast.show({ title: t('added') }); */
export function useToast() {
  const context = useContext(ToastContext);
  return context ?? fallback;
}
