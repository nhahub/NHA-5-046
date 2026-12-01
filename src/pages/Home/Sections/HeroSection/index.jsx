import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import heroLaptop from '../../../../../public/images/products/heroLaptop.png';
import Arrow from '../../../../assets/Arrow.svg';
import Buttons from '../../../../components/ui/Buttons';
import Title from '../../../../components/ui/Title';
import {
  FREE_SHIPPING_THRESHOLD,
  INSTALLMENT_PLANS,
  MAX_COMPARE_ITEMS,
} from '../../../../constants/commerce';
import { PATHS } from '../../../../constants/routes';
import { formatNumber } from '../../../../utils/formatPrice';

function Hero() {
  const { t, i18n } = useTranslation('home');
  const lang = i18n.language;

  return (
    <section>
      <div className="flex items-center gap-6 mx-20 my-[57px]">
        <div className="flex-1 min-w-0">
          <div>
            <p className="text-(--color-text-muted) text-[12px] whitespace-pre">
              {t('hero.eyebrow')}
            </p>
          </div>
          <div>
            <Title title={t('hero.title')} style="text-[60px] leading-[1.08] my-[23px]" />
            <p className="text-(--color-text-muted) text-[17px]">{t('hero.text')}</p>
          </div>
          <div className="my-[24px] flex items-center gap-3">
            <Link to={PATHS.PRODUCTS}>
              <Buttons btnTitle={t('hero.browse')} btnStyle=" text-[16px] w-50 h-15" icon={Arrow} />
            </Link>
            <div>
              <Link to={PATHS.FINDER}>
                <button className=" text-[16px]  flex items-center justify-center gap-2 font-semibold rounded-lg w-50 h-15  cursor-pointer border border-(--color-ink) whitespace-nowrap hover:bg-(--color-ink) hover:text-(--color-surface) transition duration-500 ease-in-out">
                  <div className="w-2 h-2 bg-(--color-gold)"></div>
                  {t('hero.finder')}
                </button>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 border-t border-(--color-line) pt-5 ">
            <div className="flex gap-2">
              <div className="flex flex-col pt-4">
                <h2 className="text-(--color-ink) font-semibold text-[26px]">
                  {formatNumber(Math.max(...INSTALLMENT_PLANS), lang)}
                </h2>
                <p className="text-(--color-text-muted) font-sans text-[13px]">
                  {t('hero.stats.months')}
                </p>
              </div>
            </div>
            <div className="flex flex-col  pt-4">
              <h2 className="text-(--color-ink) font-semibold text-[26px]">
                {formatNumber(MAX_COMPARE_ITEMS, lang)}
              </h2>
              <p className="text-(--color-text-muted) font-sans text-[13px]">
                {t('hero.stats.compare')}
              </p>
            </div>
            <div className="flex">
              <div className="flex flex-col  pt-4">
                <h2 className="text-(--color-ink) font-semibold text-[26px]">
                  {formatNumber(FREE_SHIPPING_THRESHOLD, lang)}
                </h2>
                <p className="text-(--color-text-muted) font-sans text-[13px]">
                  {t('hero.stats.delivery')}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center flex-1 min-w-0 w-[635px] h-[528px] bg-[#f3f5f851] border-t-16 border-l-16 border-r border-b rounded border-[#e8ecf27c]">
          <img src={heroLaptop} alt={t('hero.imageAlt')} className="" />
        </div>
      </div>
      <div className="h-px w-full bg-(--color-line) mt-[57px]"></div>
    </section>
  );
}

export default Hero;
