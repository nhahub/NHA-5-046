import { describe, expect, it } from 'vitest';

import { cardDigits, validateCard } from './validateCard';

const now = new Date(2026, 11, 3);
const valid = {
  cardName: 'Mona Hassan',
  cardNumber: '4111 1111 1111 4021',
  expiry: '08 / 28',
  cvv: '123',
};

describe('validateCard', () => {
  it('accepts a well-formed card, with or without spaces', () => {
    expect(validateCard(valid, now)).toEqual({});
    expect(
      validateCard({ ...valid, cardNumber: '4111111111114021', expiry: '12/26' }, now),
    ).toEqual({});
  });

  it('flags every wrong field', () => {
    expect(
      validateCard({ cardName: ' ', cardNumber: '4111 1111', expiry: '13/28', cvv: '12' }, now),
    ).toEqual({
      cardName: 'cardNameRequired',
      cardNumber: 'cardNumberInvalid',
      expiry: 'expiryInvalid',
      cvv: 'cvvInvalid',
    });
  });

  it('rejects letters in the card number and an expired card', () => {
    expect(
      validateCard({ ...valid, cardNumber: '4111 1111 1111 40a1', expiry: '11 / 26' }, now),
    ).toEqual({ cardNumber: 'cardNumberInvalid', expiry: 'expiryPast' });
  });
});

describe('cardDigits', () => {
  it('keeps only the digits', () => {
    expect(cardDigits('4111 1111-1111 4021')).toBe('4111111111114021');
  });
});
