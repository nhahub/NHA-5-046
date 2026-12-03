import { useTranslation } from 'react-i18next';

import { GOVERNORATES } from '../../constants/governorates';
import { calcShipping } from '../../utils/cartTotals';
import { deliveryDate } from '../../utils/checkoutOrder';
import { formatDay } from '../../utils/formatDate';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../ui/Button';
import ChoiceList from '../ui/ChoiceList';
import Input from '../ui/Input';
import Select from '../ui/Select';

// Two fields a row from the tablet width; WIDE takes the whole row.
const FIELDS = 'grid gap-4 md:grid-cols-2';
const WIDE = 'md:col-span-2';
const SECTION = 'm-0 min-w-0 border-0 p-0';
const LEGEND = 'mb-3 p-0 font-mono text-mono-label text-text-muted uppercase';

/** Checkout step 1: contact, delivery address and delivery method. */
function ShippingStep({ form, subtotal, express, expressAvailable, onExpressChange, onContinue }) {
  const { t, i18n } = useTranslation('checkout');
  const lang = i18n.language;
  const fee = (value) => (value === 0 ? t('delivery.free') : formatPrice(value, lang));

  const field = (name, props = {}) => {
    const code = form.errorOf(name);
    return (
      <Input
        id={`checkout-${name}`}
        label={t(`fields.${name}`)}
        error={code && t(`errors.${code}`)}
        {...form.field(name)}
        {...props}
      />
    );
  };

  const delivery = [
    {
      value: 'standard',
      label: t('delivery.standard'),
      description: t('delivery.standardNote', { date: formatDay(deliveryDate(false), lang) }),
      aside: fee(calcShipping(subtotal)),
    },
    // Express is offered only where it exists (Cairo and Giza).
    expressAvailable && {
      value: 'express',
      label: t('delivery.express'),
      description: t('delivery.expressNote', { date: formatDay(deliveryDate(true), lang) }),
      aside: fee(calcShipping(subtotal, { express: true })),
    },
  ].filter(Boolean);

  return (
    <form onSubmit={form.handleSubmit(onContinue)} noValidate className="flex flex-col gap-7">
      <fieldset className={SECTION}>
        <legend className={LEGEND}>{t('sections.contact')}</legend>
        <div className={FIELDS}>
          {field('email', {
            type: 'email',
            autoComplete: 'email',
            placeholder: t('fields.emailPlaceholder'),
          })}
          {field('phone', {
            type: 'tel',
            autoComplete: 'tel',
            inputMode: 'numeric',
            placeholder: t('fields.phonePlaceholder'),
          })}
        </div>
      </fieldset>

      <fieldset className={SECTION}>
        <legend className={LEGEND}>{t('sections.address')}</legend>
        <div className={FIELDS}>
          {field('fullName', { autoComplete: 'name', className: WIDE })}
          <Select
            id="checkout-governorate"
            label={t('fields.governorate')}
            options={GOVERNORATES.map(({ value, key }) => ({
              value,
              label: t(`governorates.${key}`),
            }))}
            error={form.errorOf('governorate') && t(`errors.${form.errorOf('governorate')}`)}
            {...form.field('governorate')}
          />
          {field('area', { placeholder: t('fields.areaPlaceholder') })}
          {field('street', { autoComplete: 'address-line1', className: WIDE })}
          {field('building')}
          {field('floor')}
          {field('landmark', { optionalText: t('fields.optional'), className: WIDE })}
        </div>
      </fieldset>

      <ChoiceList
        legend={t('sections.delivery')}
        name="checkout-delivery"
        variant="cards"
        options={delivery}
        value={express ? 'express' : 'standard'}
        onChange={(value) => onExpressChange(value === 'express')}
      />

      <Button type="submit" size="xl" fullWidth>
        {t('actions.toPayment')}
      </Button>
    </form>
  );
}

export default ShippingStep;
