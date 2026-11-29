import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { productPath } from '../../constants/routes';
import { quantityLimit } from '../../utils/cartItem';
import { formatPrice } from '../../utils/formatPrice';
import IconButton from '../ui/IconButton';
import ProductImage from '../ui/ProductImage';
import QuantityStepper from '../ui/QuantityStepper';

/** One row of the cart. Accessories have no page of their own, so only laptops are links. */
function CartLine({ item, onQuantityChange, onRemove }) {
  const { t, i18n } = useTranslation('cart');

  return (
    <article className="grid grid-cols-[88px_minmax(0,1fr)_auto] items-start gap-x-4 gap-y-3 border-b border-line py-5 md:grid-cols-[120px_minmax(0,1fr)_auto_auto_auto] md:gap-x-5">
      <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md bg-surface-media">
        <ProductImage src={item.image} className="h-[80%] w-[80%] object-contain" />
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <span className="font-mono text-mono-label text-text-muted uppercase">{item.brand}</span>
        {item.kind === 'accessory' ? (
          <span className="text-card-title leading-card-title font-semibold text-ink">
            {item.name}
          </span>
        ) : (
          <Link
            to={productPath(item.productId)}
            className="text-card-title leading-card-title font-semibold text-ink hover:text-blue-hover"
          >
            {item.name}
          </Link>
        )}
        {item.specsLine && (
          <span className="font-mono text-mono-label text-text-muted">
            <bdi>{item.specsLine}</bdi>
          </span>
        )}
        {item.options && (
          <dl className="flex flex-wrap gap-x-3 gap-y-1 text-small">
            {Object.entries(item.options).map(([group, label]) => (
              <div key={group} className="flex gap-1">
                <dt className="text-text-muted">{t(`options.${group}`)}</dt>
                <dd>
                  <bdi>{label}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="col-2 md:col-3">
        <QuantityStepper
          value={item.quantity}
          max={quantityLimit(item.stock)}
          onChange={onQuantityChange}
        />
      </div>

      <strong className="col-2 text-price-line font-semibold md:col-4 md:min-w-30 md:text-end">
        {formatPrice(item.price * item.quantity, i18n.language)}
      </strong>

      <IconButton
        icon="close"
        size="sm"
        className="col-3 row-1 md:col-5"
        label={t('removeItem', { name: item.name })}
        onClick={onRemove}
      />
    </article>
  );
}

export default CartLine;
