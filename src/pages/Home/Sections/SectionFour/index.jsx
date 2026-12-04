import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import Container from '../../../../components/ui/Container';
import { GAMING_WEEK_END } from '../../../../constants/offers';
import { categoryPath } from '../../../../constants/routes';
import useCountDown from '../../../../hooks/useCountDown';
import { formatNumber } from '../../../../utils/formatPrice';

const DEALS_LINK =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-surface px-6 py-3 font-bold text-ink transition duration-200 ease-linear hover:bg-gold-hover hover:text-ink';

function SectionFour() {
  const { t, i18n } = useTranslation('home');
  const lang = i18n.language;
  const { days, hours, minutes, ExpiredDate } = useCountDown(GAMING_WEEK_END);
  const timeLeft = [
    { unit: 'days', value: days },
    { unit: 'hours', value: hours },
    { unit: 'minutes', value: minutes },
  ];

  const twoDigits = (value) => formatNumber(value, lang).padStart(2, formatNumber(0, lang));
  if (ExpiredDate) return null;

  return (
    <Container as="section">
      <div className="flex flex-col gap-5 rounded-lg bg-ink px-6 py-7 md:flex-row md:flex-wrap md:items-center md:justify-between md:px-9 xl:flex-nowrap">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-[12px] text-gold">{t('gamingWeek.eyebrow')}</p>
          <h2 className="text-[20px] leading-[1.2] font-bold text-surface md:text-[24px] xl:text-[36px]">
            {t('gamingWeek.title')}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          {timeLeft.map(({ unit, value }) => (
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
