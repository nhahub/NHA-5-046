import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { Navigate, useLocation, useSearchParams } from 'react-router-dom';

import { redirectPath } from './redirectPath';
import CreateAccountForm from '../../components/account/CreateAccountForm';
import SignInForm from '../../components/account/SignInForm';
import WelcomePanel from '../../components/account/WelcomePanel';
import SegmentedControl from '../../components/ui/SegmentedControl';
import { selectCurrentUser } from '../../redux/authSlice';

/** Sign in and Create account (/auth?mode=register). Signed-in users go back to where they came from. */
function Auth() {
  const { t } = useTranslation('account');
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const user = useSelector(selectCurrentUser);
  const mode = searchParams.get('mode') === 'register' ? 'register' : 'signIn';

  if (user) return <Navigate to={redirectPath(location.state)} replace />;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] xl:-mb-18 xl:min-h-[calc(100vh-36px-72px)] xl:grid-cols-[5fr_6fr]">
      <WelcomePanel />
      <div className="px-4 pt-8 md:px-8 md:pt-12 xl:pt-14 xl:pb-18">
        <div className="mx-auto flex max-w-110 flex-col gap-6">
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
