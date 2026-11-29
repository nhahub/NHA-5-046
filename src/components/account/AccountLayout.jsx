import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import styles from './AccountLayout.module.css';
import { PATHS } from '../../constants/routes';
import { selectCurrentUser, signOut } from '../../redux/authSlice';
import AccountNav from '../ui/AccountNav';
import Button from '../ui/Button';
import Container from '../ui/Container';

/** Title, side navigation and content of Account, My orders, Order details and Wishlist (open to guests). */
function AccountLayout({ title, meta, children }) {
  const { t } = useTranslation('account');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectCurrentUser);

  // Leaves the page first: signing out on a protected page would send the guest to sign in.
  const handleSignOut = async () => {
    await navigate(PATHS.HOME, { flushSync: true });
    dispatch(signOut());
  };

  return (
    <Container className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        {meta && <p className={styles.meta}>{meta}</p>}
      </header>
      <div className={styles.layout}>
        <div className={styles.side}>
          <AccountNav
            links={[
              { to: PATHS.ACCOUNT, label: t('nav.account'), end: true },
              { to: PATHS.ORDERS, label: t('nav.orders') },
              { to: PATHS.WISHLIST, label: t('nav.wishlist') },
            ]}
          />
          {user && (
            <Button variant="danger" className={styles.signOut} onClick={handleSignOut}>
              {t('nav.signOut')}
            </Button>
          )}
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </Container>
  );
}

export default AccountLayout;
