import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import Container from '../../../../components/ui/Container';
import { categoryPath } from '../../../../constants/routes';
import { formatNumber } from '../../../../utils/formatPrice';

// Time left in the Gaming week, as Figma shows it.
const TIME_LEFT = [
  { unit: 'days', value: 2 },
  { unit: 'hours', value: 14 },
  { unit: 'minutes', value: 32 },
];

// White link with ink text, gold on hover; it needs its own hover colour (the base a:hover is blue).
const DEALS_LINK =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-surface px-6 py-3 font-bold text-ink transition duration-200 ease-linear hover:bg-gold-hover hover:text-ink';

/** Gaming week banner: the offer, the time left and the link to every deal. */
function SectionFour() {
  const { t, i18n } = useTranslation('home');
  const lang = i18n.language;
  // Two digits in the language's own numerals: 02, or ٠٢ in Arabic.
  const twoDigits = (value) => formatNumber(value, lang).padStart(2, formatNumber(0, lang));

  return (
    <Container as="section">
      {/* One column on phones; title and time in a row from the tablet; all three in a row on desktop. */}
      <div className="flex flex-col gap-5 rounded-lg bg-ink px-6 py-7 md:flex-row md:flex-wrap md:items-center md:justify-between md:px-9 xl:flex-nowrap">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-[12px] text-gold">{t('gamingWeek.eyebrow')}</p>
          {/* Not Title: Title sets text-ink, and two colour classes on one element clash. */}
          <h2 className="text-[20px] leading-[1.2] font-bold text-surface md:text-[24px] xl:text-[36px]">
            {t('gamingWeek.title')}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          {TIME_LEFT.map(({ unit, value }) => (
            <div
              key={unit}
              className="flex size-16 flex-col items-center justify-center border border-ink-border"
            >
              <p className="text-h2-sm font-semibold text-surface">{twoDigits(value)}</p>
              <p className="font-mono text-[10px] text-line-strong">{t(`gamingWeek.${unit}`)}</p>
            </div>
          ))}
        </div>
        <Link to={categoryPath('deals')} className={`${DEALS_LINK} w-full md:w-auto`}>
          {t('gamingWeek.cta')}
          <span className="rtl:-scale-x-100" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </Container>
  );
}

export default SectionFour;
