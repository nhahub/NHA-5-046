import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { productPath } from '../../constants/routes';
import { lineSpecs, quantityLimit } from '../../utils/cartItem';
import { deliveryDate } from '../../utils/checkoutOrder';
import { formatDay } from '../../utils/formatDate';
import { formatNumber, formatPrice } from '../../utils/formatPrice';
import ProductImage from '../ui/ProductImage';
import QuantityStepper from '../ui/QuantityStepper';

// Text buttons under the line: Move to wishlist in blue, Remove in grey.
const ACTION =
  'cursor-pointer border-0 bg-transparent p-0 text-small font-semibold hover:text-blue-hover';

/**
 * One line of the cart (Figma): image, brand, name, specs, the paid warranty, stock and delivery
 * day, then Move to wishlist (laptops: the wishlist holds laptops only) and Remove; the quantity
 * and the line price at the end. Phones put the quantity and the price under the text.
 */
function CartLine({ item, onQuantityChange, onRemove, onMoveToWishlist }) {
  const { t, i18n } = useTranslation('cart');
  const lang = i18n.language;
  const isLaptop = item.kind === 'laptop';
  const specs = lineSpecs(item);
  const nameClass = 'text-card-title leading-card-title font-semibold text-ink';

  return (
    <article className="grid grid-cols-[88px_minmax(0,1fr)] items-start gap-x-4 gap-y-4 border-b border-line py-5 md:grid-cols-[120px_minmax(0,1fr)_auto_minmax(120px,auto)] md:gap-x-5">
      <div className="row-span-2 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md bg-surface-media md:row-span-1">
        <ProductImage src={item.image} className="h-[80%] w-[80%] object-contain" />
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <span className="font-mono text-mono-label text-text-muted uppercase">{item.brand}</span>
        {isLaptop ? (
          <Link to={productPath(item.productId)} className={`${nameClass} hover:text-blue-hover`}>
            {item.name}
          </Link>
        ) : (
          <span className={nameClass}>{item.name}</span>
        )}
        {specs && (
          <span className="font-mono text-mono-label text-text-muted">
            <bdi>{specs}</bdi>
          </span>
        )}
        {item.warrantyDelta > 0 && (
          <span className="text-small text-text-body">
            {t('line.warranty')}{' '}
            <b className="font-semibold text-ink">
              {t('line.warrantyValue', {
                label: item.options.warranty,
                price: formatPrice(item.warrantyDelta, lang),
              })}
            </b>
          </span>
        )}
        <span className="flex items-center gap-2 text-small text-success">
          <span className="size-1.5 flex-none rounded-full bg-success" aria-hidden="true" />
          {t('line.inStock', { date: formatDay(deliveryDate(false), lang) })}
        </span>
        <div className="mt-2 flex flex-wrap gap-4">
          {isLaptop && (
            <button
              type="button"
              className={`${ACTION} text-blue`}
              aria-label={t('line.moveLabel', { name: item.name })}
              onClick={onMoveToWishlist}
            >
              {t('line.moveToWishlist')}
            </button>
          )}
          <button
            type="button"
            className={`${ACTION} text-text-muted`}
            aria-label={t('removeItem', { name: item.name })}
            onClick={onRemove}
          >
            {t('line.remove')}
          </button>
        </div>
      </div>

      <div className="col-start-2 md:col-start-3 md:row-start-1">
        <QuantityStepper
          value={item.quantity}
          max={quantityLimit(item.stock)}
          onChange={onQuantityChange}
        />
      </div>

      <div className="col-span-2 flex flex-col items-end gap-1 md:col-span-1 md:col-start-4 md:row-start-1">
        <strong className="text-price-line font-semibold">
          {formatPrice(item.price * item.quantity, lang)}
        </strong>
        {item.quantity > 1 && (
          <span className="font-mono text-mono-xs text-text-muted uppercase">
            {t('line.each', { price: formatNumber(item.price, lang) })}
          </span>
        )}
      </div>
    </article>
  );
}

export default CartLine;
