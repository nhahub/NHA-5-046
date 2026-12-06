import { useTranslation } from 'react-i18next';

import Logo from '../Layout/Logo';

const BENEFITS = ['track', 'alerts', 'compare'];

// The ink grid behind the panel (Figma: 40px squares).
const GRID =
  'bg-ink bg-[linear-gradient(var(--color-ink-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-ink-line)_1px,transparent_1px)] bg-size-[40px_40px]';

/** Dark side of the sign in page, on desktop only: logo, the promise with 3 benefits, tagline. */
function WelcomePanel() {
  const { t } = useTranslation('account');

  return (
    <aside
      className={`hidden flex-col justify-between gap-10 px-14 py-12 text-on-ink xl:flex ${GRID}`}
    >
      <Logo onInk />
      <div className="flex flex-col gap-7">
        <p className="m-0 text-promo leading-promo font-semibold tracking-promo text-surface">
          {t('welcome.title')}
        </p>
        <ol className="m-0 flex list-none flex-col border-t border-ink-border p-0 [counter-reset:benefit]">
          {BENEFITS.map((benefit) => (
            <li
              key={benefit}
              className="flex items-center gap-4 border-b border-ink-border py-4 text-on-ink-strong [counter-increment:benefit] before:font-mono before:text-caption before:text-gold before:content-[counter(benefit,decimal-leading-zero)]"
            >
              {t(`welcome.${benefit}`)}
            </li>
          ))}
        </ol>
      </div>
      <p className="m-0 font-mono text-caption text-on-ink-muted uppercase">
        {t('common:app.tagline')}
      </p>
    </aside>
  );
}

export default WelcomePanel;
