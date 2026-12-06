import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

import DemoCredentials from './DemoCredentials';
import { PATHS } from '../../constants/routes';
import { useForm } from '../../hooks/useForm';
import { signIn } from '../../redux/authSlice';
import { DEMO_ACCOUNT } from '../../utils/demoAccounts';
import { validateSignIn } from '../../utils/validation';
import Button from '../ui/Button';
import Checkbox from '../ui/Checkbox';
import Input from '../ui/Input';
import PasswordInput from '../ui/PasswordInput';

const INITIAL_VALUES = { email: '', password: '', remember: true };

function SignInForm() {
  const { t } = useTranslation('account');
  const dispatch = useDispatch();
  const form = useForm({ initialValues: INITIAL_VALUES, validate: validateSignIn });
  // The values that were refused: the message goes away as soon as they change.
  const [refused, setRefused] = useState(null);

  const errorText = (name) => form.errorOf(name) && t(`errors.${form.errorOf(name)}`);

  const handleSignIn = (values) => {
    if (!dispatch(signIn(values))) setRefused(values);
  };

  return (
    <>
      <form className="flex flex-col gap-4.5" onSubmit={form.handleSubmit(handleSignIn)} noValidate>
        {refused === form.values && (
          <p
            className="rounded-md border border-sale bg-sale-50 px-4 py-3 text-small font-medium text-sale"
            role="alert"
          >
            {t('errors.invalidCredentials')}
          </p>
        )}
        <Input
          id="sign-in-email"
          type="email"
          size="lg"
          label={t('fields.email')}
          placeholder={t('fields.emailPlaceholder')}
          autoComplete="email"
          error={errorText('email')}
          {...form.field('email')}
        />
        <PasswordInput
          id="sign-in-password"
          size="lg"
          label={t('fields.password')}
          autoComplete="current-password"
          error={errorText('password')}
          // The demo has no password reset: support answers it from the Contact page.
          action={
            <Link to={PATHS.CONTACT} className="text-small font-semibold">
              {t('signIn.forgot')}
            </Link>
          }
          {...form.field('password')}
        />
        <Checkbox
          label={t('signIn.remember')}
          checked={form.values.remember}
          onChange={(event) => form.setValue('remember', event.target.checked)}
        />
        <Button type="submit" size="xl" fullWidth>
          {t('signIn.submit')}
        </Button>
      </form>

      <DemoCredentials
        account={DEMO_ACCOUNT}
        onUse={({ email, password }) => form.reset({ ...form.values, email, password })}
      />
    </>
  );
}

export default SignInForm;
