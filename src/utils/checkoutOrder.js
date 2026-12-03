import { cardDigits } from './validateCard';
import { governorateKey } from '../constants/governorates';

const FRIDAY = 5;

/**
 * The day an order arrives: express the next working day, standard within 4 working days.
 * Friday is the weekend in Egypt, so it is skipped.
 */
export function deliveryDate(express, from = new Date()) {
  const date = new Date(from);
  let left = express ? 1 : 4;
  while (left > 0) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() !== FRIDAY) left -= 1;
  }
  return date;
}

/**
 * The order's shipping record { fullName, phone, city, address } from the checkout form, in the
 * buyer's language. Orders keep these four fields, so My orders and Order details read them as before.
 */
export function toOrderShipping(values, t) {
  const key = governorateKey(values.governorate);
  const governorate = key ? t(`governorates.${key}`) : values.governorate;
  const landmark = values.landmark?.trim();

  return {
    fullName: values.fullName.trim(),
    phone: values.phone.trim(),
    city: t('address.city', { area: values.area.trim(), governorate }),
    address: [
      t('address.line', {
        street: values.street.trim(),
        building: values.building.trim(),
        floor: values.floor.trim(),
      }),
      landmark && t('address.landmark', { landmark }),
    ]
      .filter(Boolean)
      .join(t('address.separator')),
  };
}

/** The order's payment record. A card keeps only its last 4 digits. */
export function toOrderPayment(payment, card) {
  if (payment.method === 'card') {
    return { method: 'card', last4: cardDigits(card.cardNumber).slice(-4) };
  }
  if (payment.method === 'installments') return { method: 'installments', months: payment.months };
  return { method: 'cod' };
}
