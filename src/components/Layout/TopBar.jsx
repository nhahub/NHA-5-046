import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { PATHS } from '../../constants/routes';

const PROMO_COPIES = [0, 1, 2, 3, 4];
const LINK = 'text-on-ink hover:text-blue-hover';

/** Ink bar above the header: the sliding promo, then Track order, Help and the language. */
function TopBar() {
  const { t, i18n } = useTranslation('layout');
  const toggleLanguage = () => i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar');

  return (
    <div className="flex h-9.25 items-center justify-between gap-10 bg-ink text-caption text-on-ink">
      {/* The promo repeats 5 times and slides; screen readers hear it once. */}
      <div className="overflow-hidden">
        <div className="flex animate-marquee gap-10">
          {PROMO_COPIES.map((copy) => (
            <span
              key={copy}
              className="font-mono tracking-[0.02em] whitespace-nowrap"
              aria-hidden={copy > 0 || undefined}
            >
              {t('promo')}
            </span>
          ))}
        </div>
      </div>
      {/* Phones find these links in the menu. */}
      <nav
        className="mx-3 hidden items-center gap-5 whitespace-nowrap md:inline-flex"
        aria-label={t('nav.help')}
      >
        <Link to={PATHS.ORDERS} className={LINK}>
          {t('nav.trackOrder')}
        </Link>
        <Link to={PATHS.FAQ} className={LINK}>
          {t('nav.help')}
        </Link>
        <button
          type="button"
          className="cursor-pointer border-0 bg-transparent p-0 text-on-ink hover:text-blue-hover"
          onClick={toggleLanguage}
        >
          {t('language.switchTo')}
        </button>
      </nav>
    </div>
  );
}

export default TopBar;
