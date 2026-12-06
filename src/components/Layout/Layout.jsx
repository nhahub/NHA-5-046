import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation } from 'react-router-dom';

import Footer from './Footer';
import Navbar from './Navbar';
import SimpleHeader from './SimpleHeader';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { pageChrome } from '../../utils/pageChrome';
import { pageTitle } from '../../utils/pageTitle';
import CategoryNav from '../products/CategoryNav';
import ToastProvider from '../ui/ToastProvider';

/** Frame of every page: skip link, the page's header, the page, its footer (see pageChrome). */
function Layout() {
  const { t } = useTranslation('layout');
  const { pathname, search } = useLocation();
  const chrome = pageChrome(pathname);

  // The browser tab title (Product details sets its own: title is null there).
  const title = pageTitle(pathname, search);
  useDocumentTitle(title && t(`titles.${title.key}`, title.values));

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
        {chrome.header === 'simple' && <SimpleHeader page={chrome.simple} />}
        {(chrome.header === 'store' || chrome.header === 'short') && (
          <Navbar
            variant={chrome.header}
            current={chrome.current}
            mobileSearch={chrome.mobileSearch}
          />
        )}
        {chrome.categories && <CategoryNav />}
        <main id="main" className="flex-1" tabIndex={-1}>
          <Outlet />
        </main>
        {chrome.footer !== 'none' && <Footer variant={chrome.footer} />}
      </div>
    </ToastProvider>
  );
}

export default Layout;
