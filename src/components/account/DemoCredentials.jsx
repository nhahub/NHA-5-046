import { useTranslation } from 'react-i18next';

import Button from '../ui/Button';

/** The demo account under the sign in form, with a button that fills it in. */
function DemoCredentials({ account, onUse }) {
  const { t } = useTranslation('account');

  return (
    <section
      className="flex flex-col gap-3 rounded-md border border-dashed border-line-strong bg-surface-subtle p-4"
      aria-labelledby="demo-account-title"
    >
      <h2 id="demo-account-title" className="text-ui">
        {t('demo.title')}
      </h2>
      <dl className="flex flex-col gap-2 text-small">
        <div className="flex flex-wrap justify-between gap-3">
          <dt className="text-text-muted">{t('fields.email')}</dt>
          <dd className="font-mono font-semibold [overflow-wrap:anywhere] [direction:ltr]">
            {account.email}
          </dd>
        </div>
        <div className="flex flex-wrap justify-between gap-3">
          <dt className="text-text-muted">{t('fields.password')}</dt>
          <dd className="font-mono font-semibold [overflow-wrap:anywhere] [direction:ltr]">
            {account.password}
          </dd>
        </div>
      </dl>
      <Button variant="outline" fullWidth onClick={() => onUse(account)}>
        {t('demo.use')}
      </Button>
    </section>
  );
}

export default DemoCredentials;
