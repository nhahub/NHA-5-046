import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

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
    <Container className="pt-8 pb-16">
      <header className="mb-6 flex flex-col gap-2">
        <h1 className="text-title-account leading-title-account font-semibold tracking-title-account">
          {title}
        </h1>
        {meta && <p className="font-mono text-mono-label text-text-muted uppercase">{meta}</p>}
      </header>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 xl:grid-cols-[240px_minmax(0,1fr)] xl:gap-x-12">
        <div>
          <AccountNav
            links={[
              { to: PATHS.ACCOUNT, label: t('nav.account'), end: true },
              { to: PATHS.ORDERS, label: t('nav.orders') },
              { to: PATHS.WISHLIST, label: t('nav.wishlist') },
            ]}
          />
          {user && (
            <Button variant="danger" className="mt-3" onClick={handleSignOut}>
              {t('nav.signOut')}
            </Button>
          )}
        </div>
        <div className="flex min-w-0 flex-col gap-12">{children}</div>
      </div>
    </Container>
  );
}

export default AccountLayout;
