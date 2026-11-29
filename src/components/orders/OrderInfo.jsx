import { useTranslation } from 'react-i18next';

/** Where the order goes and how it is paid. */
function OrderInfo({ shipping, payment }) {
  const { t } = useTranslation('orders');

  return (
    <dl className="flex flex-col gap-5 text-ui">
      <div>
        <dt className="mb-1 font-mono text-mono-label text-text-muted uppercase">{t('address')}</dt>
        {[shipping.fullName, shipping.address, shipping.city, shipping.phone].map((line) => (
          <dd key={line}>
            <bdi>{line}</bdi>
          </dd>
        ))}
      </div>
      <div>
        <dt className="mb-1 font-mono text-mono-label text-text-muted uppercase">
          {t('payment.label')}
        </dt>
        <dd>{t(`payment.${payment.method}`)}</dd>
      </div>
    </dl>
  );
}

export default OrderInfo;
