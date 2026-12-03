import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import { useToast } from './useToast';
import { addItem, selectCartItems } from '../redux/cartSlice';
import { isAtQuantityLimit } from '../utils/cartItem';

/**
 * Adds a cart line and says so in a toast. Returns true when it was added.
 * Out of stock: nothing happens (its button is disabled anyway).
 * Most units already in the cart (BR-03): nothing is added and an error toast says why.
 *   const addToCart = useAddToCart();
 *   addToCart(toCartItem(product));
 */
export function useAddToCart() {
  const { t } = useTranslation('cart');
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const toast = useToast();

  return (item) => {
    if (!(item.stock > 0)) return false;

    if (isAtQuantityLimit(items, item)) {
      toast.show({ title: t('toast.limit'), tone: 'error' });
      return false;
    }

    dispatch(addItem(item));
    toast.show({ title: t('toast.added') });
    return true;
  };
}
