import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation } from 'react-router-dom';

import Footer from './Footer';
import styles from './Layout.module.css';
import Navbar from './Navbar';

/** Frame of every page: skip link, navbar, the page, footer. */
function Layout() {
  const { t } = useTranslation('layout');
  const { pathname } = useLocation();

  // Every new page opens at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={styles.layout}>
      <a href="#main" className={styles.skipLink}>
        {t('skipToContent')}
      </a>
      <Navbar />
      <main id="main" className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
