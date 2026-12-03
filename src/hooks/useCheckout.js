import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { useForm } from './useForm';
import { DEFAULT_INSTALLMENT_MONTHS, EXPRESS_CITIES } from '../constants/commerce';
import { GOVERNORATES } from '../constants/governorates';
import { selectCurrentUser } from '../redux/authSlice';
import { selectCartItems, selectPromoCode } from '../redux/cartSlice';
import { canPayCash } from '../utils/canPayCash';
import { calcCartTotals } from '../utils/cartTotals';
import { validateCard } from '../utils/validateCard';
import { validateShipping } from '../utils/validateShipping';

/** The signed-in buyer's details and default address fill the form; the buyer can change them. */
function shippingFromUser(user) {
  const address = user?.addresses?.find((item) => item.isDefault) ?? user?.addresses?.[0];
  const known = GOVERNORATES.some((item) => item.value === address?.city);

  // In the order of the form: the first wrong field gets the focus.
  return {
    email: user?.email ?? '',
    phone: address?.phone ?? user?.phone ?? '',
    fullName: address?.fullName ?? user?.fullName ?? '',
    governorate: known ? address.city : GOVERNORATES[0].value,
    area: '',
    street: address?.address ?? '',
    building: '',
    floor: '',
    landmark: '',
  };
}

const EMPTY_CARD = { cardName: '', cardNumber: '', expiry: '', cvv: '' };

/**
 * Everything the 3 checkout steps share: the cart, the shipping form, the delivery choice,
 * the payment choice and card form, and the totals. The page keeps them while the buyer moves
 * between steps.
 */
export function useCheckout() {
  const items = useSelector(selectCartItems);
  const promoCode = useSelector(selectPromoCode);
  const user = useSelector(selectCurrentUser);

  const shipping = useForm({ initialValues: shippingFromUser(user), validate: validateShipping });
  const card = useForm({ initialValues: EMPTY_CARD, validate: validateCard });
  const [expressChosen, setExpress] = useState(false);
  const [paymentChosen, setPayment] = useState({
    method: 'card',
    months: DEFAULT_INSTALLMENT_MONTHS,
  });

  // Express only in Cairo and Giza: another governorate falls back to standard delivery.
  const expressAvailable = EXPRESS_CITIES.includes(shipping.values.governorate);
  const express = expressChosen && expressAvailable;

  const totals = useMemo(
    () => calcCartTotals(items, { promoCode, express }),
    [items, promoCode, express],
  );

  // Cash on delivery only under COD_MAX_TOTAL: a bigger total falls back to the card.
  const cashAvailable = canPayCash(totals.total);
  const payment =
    paymentChosen.method === 'cod' && !cashAvailable
      ? { ...paymentChosen, method: 'card' }
      : paymentChosen;

  return {
    items,
    user,
    shipping,
    card,
    express,
    expressAvailable,
    setExpress,
    payment,
    setPayment,
    cashAvailable,
    totals,
  };
}

export default useCheckout;
