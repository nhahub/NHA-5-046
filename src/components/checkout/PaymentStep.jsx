import { useTranslation } from 'react-i18next';

import { COD_MAX_TOTAL } from '../../constants/commerce';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../ui/Button';
import ChoiceList from '../ui/ChoiceList';
import Input from '../ui/Input';
import InstallmentPicker from '../ui/InstallmentPicker';

// Two fields a row from the tablet width; WIDE takes the whole row.
const FIELDS = 'grid gap-4 md:grid-cols-2';
const WIDE = 'md:col-span-2';

/** Checkout step 2: card, installments or cash on delivery. */
function PaymentStep({ payment, onPaymentChange, card, total, cashAvailable, onBack, onContinue }) {
  const { t, i18n } = useTranslation('checkout');
  const limit = formatPrice(COD_MAX_TOTAL, i18n.language);

  const field = (name, props = {}) => {
    const code = card.errorOf(name);
    return (
      <Input
        id={`checkout-${name}`}
        label={t(`payment.${name}`)}
        error={code && t(`errors.${code}`)}
        {...card.field(name)}
        {...props}
      />
    );
  };

  const methods = [
    {
      value: 'card',
      label: t('payment.card'),
      description: t('payment.cardNote'),
      aside: t('payment.cardTag'),
    },
    {
      value: 'installments',
      label: t('payment.installments'),
      description: t('payment.installmentsNote'),
      aside: t('payment.installmentsTag'),
    },
    {
      value: 'cod',
      label: t('payment.cod'),
      // Over the limit the option is off and its line says why, in red.
      description: cashAvailable ? (
        t('payment.codNote', { limit })
      ) : (
        <span className="text-sale">{t('payment.codUnavailable', { limit })}</span>
      ),
      aside: t('payment.codTag'),
      disabled: !cashAvailable,
    },
  ];

  // Only the card has fields to check.
  const handleSubmit =
    payment.method === 'card'
      ? card.handleSubmit(onContinue)
      : (event) => {
          event.preventDefault();
          onContinue();
        };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <ChoiceList
        legend={t('sections.payment')}
        name="checkout-payment"
        variant="cards"
        options={methods}
        value={payment.method}
        onChange={(method) => onPaymentChange({ ...payment, method })}
      />

      {payment.method === 'card' && (
        <div className={FIELDS}>
          {field('cardName', { autoComplete: 'cc-name', className: WIDE })}
          {field('cardNumber', {
            autoComplete: 'cc-number',
            inputMode: 'numeric',
            placeholder: t('payment.cardNumberPlaceholder'),
            className: WIDE,
          })}
          {field('expiry', {
            autoComplete: 'cc-exp',
            inputMode: 'numeric',
            placeholder: t('payment.expiryPlaceholder'),
          })}
          {field('cvv', {
            autoComplete: 'cc-csc',
            inputMode: 'numeric',
            placeholder: t('payment.cvvPlaceholder'),
          })}
        </div>
      )}

      {payment.method === 'installments' && (
        <InstallmentPicker
          price={total}
          value={payment.months}
          onChange={(months) => onPaymentChange({ ...payment, months })}
        />
      )}

      <p className="text-caption text-text-muted">{t('payment.demoNote')}</p>

      <div className="flex flex-col-reverse gap-3 md:flex-row md:items-center md:justify-between">
        <Button variant="link" onClick={onBack}>
          {t('actions.backToShipping')}
        </Button>
        <Button type="submit" size="xl">
          {t('actions.toReview')}
        </Button>
      </div>
    </form>
  );
}

export default PaymentStep;
