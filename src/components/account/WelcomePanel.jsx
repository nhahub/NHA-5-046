import { useTranslation } from 'react-i18next';

import logo from '../../assets/worktech-logo.jpg';

const BENEFITS = ['track', 'alerts', 'compare'];

/** Dark side of the sign in page, on desktop only. */
function WelcomePanel() {
  const { t } = useTranslation('account');

  return (
    <aside className="hidden flex-col gap-8 bg-ink bg-[linear-gradient(var(--color-ink-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-ink-line)_1px,transparent_1px)] bg-size-[40px_40px] p-14 text-on-ink xl:flex">
      <img className="w-13 rounded-md bg-surface p-1" src={logo} alt="" />
      <p className="max-w-105 text-promo leading-promo font-semibold tracking-promo text-surface">
        {t('welcome.title')}
      </p>
      <ol className="m-0 flex list-none flex-col gap-4 p-0 [counter-reset:benefit]">
        {BENEFITS.map((benefit) => (
          <li
            key={benefit}
            className="flex gap-4 [counter-increment:benefit] before:font-mono before:text-gold before:content-[counter(benefit,decimal-leading-zero)]"
          >
            {t(`welcome.${benefit}`)}
          </li>
        ))}
      </ol>
      <p className="mt-auto text-small text-on-ink-muted">{t('common:app.tagline')}</p>
    </aside>
  );
}

export default WelcomePanel;
