import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation } from 'react-router-dom';

import Footer from './Footer';
import Navbar from './Navbar';
import ToastProvider from '../ui/ToastProvider';

/** Frame of every page: skip link, navbar, the page, footer. */
function Layout() {
  const { t } = useTranslation('layout');
  const { pathname } = useLocation();

  // Every new page opens at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // ToastProvider lets every page show a toast (useToast).
  return (
    <ToastProvider>
      <div className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="absolute start-4 -top-25 z-100 rounded-md bg-ink px-4 py-2 text-surface hover:text-blue-hover focus:top-2 focus:text-surface"
        >
          {t('skipToContent')}
        </a>
        <Navbar />
        <main id="main" className="flex-1" tabIndex={-1}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </ToastProvider>
  );
}

export default Layout;
