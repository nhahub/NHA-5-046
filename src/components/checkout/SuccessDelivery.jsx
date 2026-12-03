import { useTranslation } from 'react-i18next';

import { orderPath, PATHS } from '../../constants/routes';
import { formatPrice } from '../../utils/formatPrice';
import { monthlyInstallment } from '../../utils/pricing';
import Button from '../ui/Button';

const LABEL = 'mb-1 font-mono text-mono-label text-text-muted uppercase';

/** Order success: where it goes, how it is paid, and what to do next. */
function SuccessDelivery({ order }) {
  const { t, i18n } = useTranslation('orderSuccess');
  const money = (value) => formatPrice(value, i18n.language);
  const { shipping, payment, totals } = order;

  const paymentLine = {
    card: t(payment.last4 ? 'payment.card' : 'payment.cardOnly', {
      last4: payment.last4,
      total: money(totals.total),
    }),
    installments: t('payment.installments', {
      months: payment.months,
      monthly: money(monthlyInstallment(totals.total, payment.months)),
    }),
    cod: t('payment.cod', { total: money(totals.total) }),
  }[payment.method];

  return (
    <section
      className="flex flex-col gap-5 rounded-lg border border-line bg-surface p-6"
      aria-label={t('deliverTo')}
    >
      <dl className="flex flex-col gap-5 text-ui">
        <div className="border-b border-line pb-5">
          <dt className={LABEL}>{t('deliverTo')}</dt>
          {[shipping.fullName, shipping.address, shipping.city].map((line) => (
            <dd key={line} className="leading-[1.6]">
              <bdi>{line}</bdi>
            </dd>
          ))}
        </div>
        <div className="border-b border-line pb-5">
          <dt className={LABEL}>{t('payment.label')}</dt>
          <dd>{paymentLine}</dd>
        </div>
      </dl>

      <div className="flex flex-col gap-3 md:flex-row">
        <Button to={orderPath(order.id)} size="lg" className="md:flex-1">
          {t('actions.track')}
        </Button>
        <Button to={PATHS.PRODUCTS} variant="outline" size="lg" className="md:flex-1">
          {t('actions.continueShopping')}
        </Button>
      </div>
    </section>
  );
}

export default SuccessDelivery;
