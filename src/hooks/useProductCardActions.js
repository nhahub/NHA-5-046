import { useDispatch, useSelector } from 'react-redux';

import { specsLine } from '../components/products/specsLine';
import { addItem } from '../redux/cartSlice';
import { selectCompareIds, toggleCompare } from '../redux/compareSlice';
import { selectWishlistItems, toggleWishlist } from '../redux/wishlistSlice';
import { toCartItem } from '../utils/cartItem';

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

  return (product, { selection } = {}) => ({
    inWishlist: wishlist.some((item) => item.productId === product.id),
    inCompare: compareIds.includes(product.id),
    onAddToCart: () =>
      dispatch(addItem(toCartItem(product, { selection, specsLine: specsLine(product.specs) }))),
    onToggleWishlist: () =>
      dispatch(toggleWishlist({ productId: product.id, price: product.price })),
    onToggleCompare: () => dispatch(toggleCompare(product.id)),
  });
}
