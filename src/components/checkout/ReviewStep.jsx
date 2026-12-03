import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { formatPrice } from '../../utils/formatPrice';
import { monthlyInstallment } from '../../utils/pricing';
import Button from '../ui/Button';
import Checkbox from '../ui/Checkbox';

/** One read-only block (Deliver to, Delivery, Payment) with an Edit link back to its step. */
function ReviewBlock({ label, onEdit, editLabel, children }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
      <div className="flex min-w-0 flex-col gap-1.5 text-ui">
        <span className="font-mono text-mono-label text-text-muted uppercase">{label}</span>
        {children}
      </div>
      <Button variant="link" onClick={onEdit} aria-label={`${editLabel}: ${label}`}>
        {editLabel}
      </Button>
    </div>
  );
}

/**
 * Checkout step 3: what will be sent, the policies box, and Place order.
 * shipping is the order's record ({ fullName, phone, city, address }), payment the chosen method.
 */
function ReviewStep({
  shipping,
  express,
  shippingFee,
  payment,
  cardLast4,
  total,
  placing,
  onEdit,
  onPlace,
}) {
  const { t, i18n } = useTranslation('checkout');
  const money = (value) => formatPrice(value, i18n.language);
  const [agreed, setAgreed] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!agreed) {
      setShowError(true);
      return;
    }
    onPlace();
  };

  const paymentLine = {
    card: t('review.card', { last4: cardLast4 }),
    installments: t('review.installments', {
      months: payment.months,
      monthly: money(monthlyInstallment(total, payment.months)),
    }),
    cod: t('payment.cod'),
  }[payment.method];

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <ReviewBlock
        label={t('sections.deliverTo')}
        onEdit={() => onEdit(0)}
        editLabel={t('actions.edit')}
      >
        <strong className="font-semibold">
          <bdi>{shipping.fullName}</bdi>
        </strong>
        <bdi>{shipping.address}</bdi>
        <span>
          <bdi>{shipping.city}</bdi> · <bdi>{shipping.phone}</bdi>
        </span>
      </ReviewBlock>

      <ReviewBlock
        label={t('sections.deliveryReview')}
        onEdit={() => onEdit(0)}
        editLabel={t('actions.edit')}
      >
        <span>
          <strong className="font-semibold">
            {t(express ? 'delivery.express' : 'delivery.standard')}
          </strong>
          {' · '}
          {t(express ? 'delivery.expressTime' : 'delivery.standardTime')}
          {' · '}
          {shippingFee === 0 ? t('delivery.free') : money(shippingFee)}
        </span>
      </ReviewBlock>

      <ReviewBlock
        label={t('sections.paymentReview')}
        onEdit={() => onEdit(1)}
        editLabel={t('actions.edit')}
      >
        <strong className="font-semibold">{paymentLine}</strong>
      </ReviewBlock>

      <div className="flex flex-col gap-1.5">
        <Checkbox
          label={t('review.agree')}
          checked={agreed}
          onChange={(event) => {
            setAgreed(event.target.checked);
            setShowError(false);
          }}
          aria-invalid={showError || undefined}
          aria-describedby={showError ? 'checkout-agree-error' : undefined}
        />
        {showError && (
          <span id="checkout-agree-error" className="text-caption font-medium text-sale">
            {t('errors.agree')}
          </span>
        )}
      </div>

      <Button type="submit" size="xl" fullWidth loading={placing}>
        {t('review.placeOrder', { total: money(total) })}
      </Button>
      <p className="text-caption text-text-muted">{t('review.cancelNote')}</p>
    </form>
  );
}

export default ReviewStep;
