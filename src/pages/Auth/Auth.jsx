import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { Link, Navigate, useLocation, useSearchParams } from 'react-router-dom';

import { redirectPath } from './redirectPath';
import CreateAccountForm from '../../components/account/CreateAccountForm';
import SignInForm from '../../components/account/SignInForm';
import WelcomePanel from '../../components/account/WelcomePanel';
import Logo from '../../components/Layout/Logo';
import SegmentedControl from '../../components/ui/SegmentedControl';
import { PATHS } from '../../constants/routes';
import { selectCurrentUser } from '../../redux/authSlice';

/**
 * Sign in and Create account (/auth?mode=register), a split screen with no store header or
 * footer (pageChrome): the welcome panel on desktop, then the logo, "Back to store" and the form.
 * Signed-in users go back to where they came from.
 */
function Auth() {
  const { t } = useTranslation('account');
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const user = useSelector(selectCurrentUser);
  const mode = searchParams.get('mode') === 'register' ? 'register' : 'signIn';

  if (user) return <Navigate to={redirectPath(location.state)} replace />;

  return (
    <div className="grid min-h-screen grid-cols-[minmax(0,1fr)] xl:grid-cols-[5fr_6fr]">
      <WelcomePanel />
      <div className="flex flex-col justify-center gap-7 px-4 py-8 md:px-16 md:py-12">
        <div className="flex items-center justify-between gap-4">
          <Logo />
          <Link to={PATHS.HOME} className="text-ui font-semibold">
            <span className="inline-block rtl:-scale-x-100" aria-hidden="true">
              ←
            </span>{' '}
            {t('backToStore')}
          </Link>
        </div>
        <div className="mx-auto flex w-full max-w-110 flex-col gap-6">
          <SegmentedControl
            fullWidth
            ariaLabel={t('mode.label')}
            options={[
              { value: 'signIn', label: t('mode.signIn') },
              { value: 'register', label: t('mode.register') },
            ]}
            value={mode}
            onChange={(next) =>
              setSearchParams(next === 'register' ? { mode: next } : {}, {
                state: location.state,
                replace: true,
              })
            }
          />
          <div>
            <h1 className="text-[28px] tracking-h2">{t(`${mode}.title`)}</h1>
            <p className="mt-1.5 text-text-muted">{t(`${mode}.text`)}</p>
          </div>
          {mode === 'register' ? <CreateAccountForm /> : <SignInForm />}
        </div>
      </div>
    </div>
  );
}

export default Auth;
