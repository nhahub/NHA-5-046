import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import Arrow from '../../../../assets/Arrow.svg';
import Buttons from '../../../../components/ui/Buttons';
import Container from '../../../../components/ui/Container';
import Title from '../../../../components/ui/Title';
import {
  FREE_SHIPPING_THRESHOLD,
  INSTALLMENT_PLANS,
  MAX_COMPARE_ITEMS,
} from '../../../../constants/commerce';
import { PATHS } from '../../../../constants/routes';
import { formatNumber } from '../../../../utils/formatPrice';

// Outlined button with the gold Finder mark; dark on hover.
const FINDER_LINK =
  'flex h-15 w-50 cursor-pointer items-center justify-center gap-2 rounded-lg border border-(--color-ink) bg-surface text-[16px] font-semibold whitespace-nowrap text-ink transition duration-500 ease-in-out hover:bg-(--color-ink) hover:text-(--color-surface)';

const STAT_NUMBER = 'text-[26px] leading-[1.2] font-semibold text-(--color-ink)';
const STAT_LABEL = 'font-sans text-[13px] text-(--color-text-muted)';

/** Top of Home: title, intro, the two main links and three numbers, with the laptop photo. */
function Hero() {
  const { t, i18n } = useTranslation('home');
  const lang = i18n.language;

  return (
    <section>
      {/* Text above the photo on phones and tablets, side by side on desktop. */}
      <Container className="my-[57px] flex flex-col gap-6 xl:flex-row xl:items-center">
        <div className="min-w-0 flex-1">
          <div>
            <p className="text-[12px] whitespace-pre text-(--color-text-muted)">
              {t('hero.eyebrow')}
            </p>
          </div>
          <div>
            <Title
              as="h1"
              title={t('hero.title')}
              style="text-title-page md:text-display leading-[1.08] my-[23px]"
            />
            <p className="text-[17px] text-(--color-text-muted)">{t('hero.text')}</p>
          </div>
          <div className="my-[24px] flex flex-wrap items-center gap-3">
            <Buttons
              to={PATHS.PRODUCTS}
              btnTitle={t('hero.browse')}
              btnStyle="text-[16px] w-50 h-15"
              icon={Arrow}
            />
            <Link to={PATHS.FINDER} className={FINDER_LINK}>
              <span className="size-2 bg-(--color-gold)" aria-hidden="true"></span>
              {t('hero.finder')}
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-4 border-t border-(--color-line) pt-5">
            <div className="flex flex-col pt-4">
              <p className={STAT_NUMBER}>{formatNumber(Math.max(...INSTALLMENT_PLANS), lang)}</p>
              <p className={STAT_LABEL}>{t('hero.stats.months')}</p>
            </div>
            <div className="flex flex-col pt-4">
              <p className={STAT_NUMBER}>{formatNumber(MAX_COMPARE_ITEMS, lang)}</p>
              <p className={STAT_LABEL}>{t('hero.stats.compare')}</p>
            </div>
            <div className="flex flex-col pt-4">
              <p className={STAT_NUMBER}>{formatNumber(FREE_SHIPPING_THRESHOLD, lang)}</p>
              <p className={STAT_LABEL}>{t('hero.stats.delivery')}</p>
            </div>
          </div>
        </div>
        <div className="flex h-80 w-full min-w-0 flex-1 items-center justify-center rounded border-t-16 border-r border-b border-l-16 border-[#e8ecf27c] bg-[#f3f5f851] md:h-[528px] xl:w-[635px]">
          <img
            src="/images/products/heroLaptop.png"
            alt={t('hero.imageAlt')}
            className="max-h-full object-contain"
          />
        </div>
      </Container>
      <div className="mt-[57px] h-px w-full bg-(--color-line)"></div>
    </section>
  );
}

export default Hero;
