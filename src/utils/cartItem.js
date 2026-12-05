import { cartItemKey } from './cartTotals';
import { priceWithOptions, resolveSelection } from './pricing';
import { MAX_QTY_PER_ITEM } from '../constants/commerce';

/** Most units of one line (BR-03). */
export const quantityLimit = (stock) => Math.min(stock, MAX_QTY_PER_ITEM);

/**
 * Cart line of a laptop or an accessory (shape in cartTotals.js).
 * Options that are not chosen take their default, so a card and the product page give the same line.
 */
export function toCartItem(
  product,
  { selection, specsLine = product.specsLine, quantity = 1 } = {},
) {
  const isAccessory = product.kind === 'accessory';
  const options = isAccessory ? null : resolveSelection(product.options, selection);

  return {
    productId: product.id,
    kind: isAccessory ? 'accessory' : 'laptop',
    name: product.name,
    brand: product.brand,
    image: product.images?.[0] ?? null,
    specsLine,
    // Screen size of a laptop: the cart suggests accessories that fit it.
    screen: product.specs?.screen ?? null,
    // Price without options: what the wishlist saves when a line moves there.
    basePrice: product.price,
    price: options ? priceWithOptions(product.price, product.options, options) : product.price,
    warrantyDelta: options
      ? priceWithOptions(0, product.options, { warranty: options.warranty })
      : 0,
    options,
    quantity,
    stock: product.stock,
  };
}

/**
 * The spec line of a cart line with the chosen memory and storage. A laptop's specsLine is made
 * from its base specs ("i7-13650HX · 16GB · 1TB SSD · RTX 4060"); parts 2 and 3 take the options.
 */
export function lineSpecs(item) {
  const parts = item.specsLine?.split(' · ') ?? [];
  const { memory, storage } = item.options ?? {};
  if (parts.length !== 4) return item.specsLine ?? null;
  const compact = (label) => label.replace(/\s+/g, '');
  if (memory) parts[1] = compact(memory);
  if (storage) parts[2] = `${compact(storage)} SSD`;
  return parts.join(' · ');
}

/** True when the cart already holds the most units allowed of this line (BR-03). */
export function isAtQuantityLimit(items, item) {
  const line = items.find((entry) => entry.key === cartItemKey(item.productId, item.options));
  return Boolean(line) && line.quantity >= quantityLimit(item.stock);
}
