/** The digits of a card number typed with or without spaces. */
export const cardDigits = (value = '') => String(value).replace(/\D/g, '');

const EXPIRY = /^(0[1-9]|1[0-2])\s*\/?\s*(\d{2})$/;

/** True while the card works: the expiry month is this month or later. */
function isNotExpired(expiry, now) {
  const [, month, year] = expiry.trim().match(EXPIRY);
  const lastMonth = (2000 + Number(year)) * 12 + Number(month) - 1;
  return lastMonth >= now.getFullYear() * 12 + now.getMonth();
}

/**
 * Card fields of checkout step 2. Format checks only: the demo store takes no payment and keeps
 * no card number. Returns { field: errorCode } (keys of checkout:errors).
 */
export function validateCard(values = {}, now = new Date()) {
  const { cardName = '', cardNumber = '', expiry = '', cvv = '' } = values;
  const errors = {};

  if (!cardName.trim()) errors.cardName = 'cardNameRequired';
  if (cardDigits(cardNumber).length !== 16 || /[^\d\s]/.test(cardNumber)) {
    errors.cardNumber = 'cardNumberInvalid';
  }
  if (!EXPIRY.test(expiry.trim())) errors.expiry = 'expiryInvalid';
  else if (!isNotExpired(expiry, now)) errors.expiry = 'expiryPast';
  if (!/^\d{3}$/.test(cvv.trim())) errors.cvv = 'cvvInvalid';

  return errors;
}
