import i18n from 'i18next';
import { describe, expect, it } from 'vitest';

import { deliveryDate, toOrderPayment, toOrderShipping } from './checkoutOrder';

const t = i18n.getFixedT('en', 'checkout');

describe('deliveryDate', () => {
  it('skips Friday, the weekend in Egypt', () => {
    // Thursday 3 Dec 2026: express arrives Saturday, standard on Tuesday.
    const thursday = new Date(2026, 11, 3);
    expect(deliveryDate(true, thursday).getDate()).toBe(5);
    expect(deliveryDate(false, thursday).getDate()).toBe(8);
  });
});

describe('toOrderShipping', () => {
  const values = {
    email: 'mona@example.com',
    phone: '01012345678',
    fullName: ' Mona Hassan ',
    governorate: 'Cairo',
    area: 'Nasr City',
    street: '12 Abbas El Akkad St',
    building: '4',
    floor: 'Floor 3, Apt 7',
    landmark: '',
  };

  it('keeps the four fields every order has', () => {
    expect(toOrderShipping(values, t)).toEqual({
      fullName: 'Mona Hassan',
      phone: '01012345678',
      city: 'Nasr City, Cairo',
      address: '12 Abbas El Akkad St, Building 4, Floor 3, Apt 7',
    });
  });

  it('adds the landmark to the address when there is one', () => {
    expect(toOrderShipping({ ...values, landmark: 'City Stars' }, t).address).toBe(
      '12 Abbas El Akkad St, Building 4, Floor 3, Apt 7, near City Stars',
    );
  });
});

describe('toOrderPayment', () => {
  const card = { cardNumber: '4111 1111 1111 4021' };

  it('keeps only the last 4 digits of a card', () => {
    expect(toOrderPayment({ method: 'card', months: 24 }, card)).toEqual({
      method: 'card',
      last4: '4021',
    });
  });

  it('keeps the months of an installment plan, nothing for cash', () => {
    expect(toOrderPayment({ method: 'installments', months: 12 }, card)).toEqual({
      method: 'installments',
      months: 12,
    });
    expect(toOrderPayment({ method: 'cod', months: 24 }, card)).toEqual({ method: 'cod' });
  });
});
