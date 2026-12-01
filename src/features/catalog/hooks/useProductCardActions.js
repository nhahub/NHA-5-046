import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import { addItem, cartItemKey, quantityLimit, selectCartItems, toCartItem } from '@features/cart';
import { selectCompareIds, toggleCompare } from '@features/compare';
import { selectWishlistItems, toggleWishlist } from '@features/wishlist';
import { useToast } from '@shared/components/ui';

import { specsLine } from '../components/ProductCard/specsLine';

/**
 * Connects a product to the cart, the wishlist and compare.
 *   const actionsOf = useProductCardActions();
 *   <ProductCard product={product} {...actionsOf(product)} />
 * Product details also passes the chosen options: actionsOf(product, { selection }).
 */
export function useProductCardActions() {
  const dispatch = useDispatch();
  const wishlist = useSelector(selectWishlistItems);
  const compareIds = useSelector(selectCompareIds);
  const cartItems = useSelector(selectCartItems);
  const toast = useToast();
  const { t } = useTranslation('catalog');

  return (product, { selection } = {}) => ({
    inWishlist: wishlist.some((item) => item.productId === product.id),
    inCompare: compareIds.includes(product.id),
    onAddToCart: () => {
      if (!product || product.stock <= 0) return false;

      const item = toCartItem(product, { selection, specsLine: specsLine(product.specs) });
      const key = cartItemKey(item.productId, item.options);
      const existingLine = cartItems?.find((line) => line.key === key);
      const limit = quantityLimit(product.stock);

      if (existingLine && existingLine.quantity >= limit) {
        return false;
      }

      dispatch(addItem(item));
      toast.show({
        title: t('productCard.addedToCart', 'Added to cart successfully'),
        tone: 'success',
      });
      return true;
    },
    onToggleWishlist: () =>
      dispatch(toggleWishlist({ productId: product.id, price: product.price })),
    onToggleCompare: () => dispatch(toggleCompare(product.id)),
  });
}
