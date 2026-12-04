import { useTranslation } from 'react-i18next';

import Container from '../../../../components/ui/Container';
import Title from '../../../../components/ui/Title';
import { FREE_SHIPPING_THRESHOLD } from '../../../../constants/commerce';
import { formatPrice } from '../../../../utils/formatPrice';

function SectionSix() {
  const { t, i18n } = useTranslation('home');

  return (
    <Container as="section">
      <Title as="h2" title={t('howWeSell.title')} style="text-[30px]  mb-6" />
      <div className="grid gap-3 grid-cols-1 md:grid-cols-2 xl:grid-cols-4 border-t border-t-ink-line border-b border-b-line-soft">
        <div className="flex flex-col justify-between gap-4 py-4 border-e border-e-line-soft">
          <p className="text-blue text-[12px]">{t('howWeSell.specs.eyebrow')}</p>
          <h3 className="text-[17px] text-(--color-ink) font-semibold mt-3">
            {t('howWeSell.specs.title')}
          </h3>
          <p className="text-ui text-text-muted max-w-69">{t('howWeSell.specs.text')}</p>
        </div>
        <div className="flex flex-col justify-between gap-4  py-4  border-e border-e-line-soft">
          <p className="text-blue text-[12px]">{t('howWeSell.compare.eyebrow')}</p>
          <h3 className="text-[17px] text-(--color-ink) font-semibold">
            {t('howWeSell.compare.title')}
          </h3>
          <p className="text-ui text-text-muted max-w-69">{t('howWeSell.compare.text')}</p>
        </div>
        <div className="flex flex-col justify-between gap-4 py-4  border-e border-e-line-soft">
          <p className="text-blue text-[12px]">{t('howWeSell.installments.eyebrow')}</p>
          <h3 className="text-[17px] text-(--color-ink) font-semibold">
            {t('howWeSell.installments.title')}
          </h3>
          <p className="text-ui text-text-muted max-w-69">{t('howWeSell.installments.text')}</p>
        </div>
        <div className="flex flex-col justify-between gap-4 py-4 ">
          <p className="text-blue text-[12px]">{t('howWeSell.delivery.eyebrow')}</p>
          <h3 className="text-[17px] text-(--color-ink) font-semibold">
            {t('howWeSell.delivery.title', {
              amount: formatPrice(FREE_SHIPPING_THRESHOLD, i18n.language),
            })}
          </h3>
          <p className="text-ui text-text-muted max-w-69">{t('howWeSell.delivery.text')}</p>
        </div>
      </div>
    </Container>
  );
}

export default SectionSix;
