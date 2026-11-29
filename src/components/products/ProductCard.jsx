import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { specsLine } from './specsLine';
import { DEFAULT_INSTALLMENT_MONTHS, LOW_STOCK_AT } from '../../constants/commerce';
import { productPath } from '../../constants/routes';
import { discountPercent } from '../../utils/pricing';
import { getProductTag } from '../../utils/productTags';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import IconButton from '../ui/IconButton';
import Price from '../ui/Price';
import ProductImage from '../ui/ProductImage';
import Rating from '../ui/Rating';
import ValueScore from '../ui/ValueScore';

/**
 * The laptop tile of every product grid (Home, Products, Search, Wishlist, 404).
 * It only shows data and reports clicks: the caller connects cart, wishlist and compare.
 *
 * variant: catalog (default, with the rating row) | home (bigger, no rating row)
 * tag: optional { label, tone } badge when there is no discount; defaults to the product's first tag
 */
function ProductCard({
  product,
  variant = 'catalog',
  tag,
  inWishlist = false,
  inCompare = false,
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
}) {
  const { t } = useTranslation('catalog');
  const { id, brand, name, price, oldPrice, images, rating, reviewsCount, stock, valueScore } =
    product;
  const off = discountPercent(price, oldPrice);
  const outOfStock = stock === 0;
  const isHome = variant === 'home';

  const mappedTag = !tag ? getProductTag(product.tags) : null;
  const resolvedTag =
    tag ?? (mappedTag ? { label: t(mappedTag.labelKey), tone: mappedTag.tone } : null);

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-surface">
      <div className="relative flex aspect-[4/3] items-center justify-center bg-surface-media">
        <ProductImage className="h-[76%] w-[76%] object-contain" src={images?.[0]} />
        {off > 0 ? (
          <Badge tone="sale" className="absolute start-2.5 top-2.5">
            −{off}%
          </Badge>
        ) : (
          resolvedTag && (
            <Badge tone={resolvedTag.tone} className="absolute start-2.5 top-2.5">
              {resolvedTag.label}
            </Badge>
          )
        )}
        <IconButton
          icon="heart"
          size="sm"
          className="absolute end-2 top-2"
          label={t('productCard.saveToWishlist')}
          pressed={inWishlist}
          onClick={onToggleWishlist}
        />
      </div>

      <div className={`flex flex-1 flex-col gap-2 ${isHome ? 'p-4' : 'p-3.5'}`}>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-mono-label text-text-muted uppercase">{brand}</span>
          <ValueScore score={valueScore} />
        </div>

        <Link
          to={productPath(id)}
          className={`leading-[1.3] font-semibold text-ink hover:text-blue ${isHome ? 'text-card-title' : 'text-body'}`}
        >
          {name}
        </Link>

        {!isHome && (
          <div className="flex flex-wrap items-center gap-2">
            <Rating value={rating} count={reviewsCount} />
            {stock <= LOW_STOCK_AT && (
              <span className="ms-auto font-mono text-mono-xs text-value uppercase">
                {outOfStock
                  ? t('productCard.outOfStock')
                  : t('productCard.onlyLeft', { count: stock })}
              </span>
            )}
          </div>
        )}

        <span className="font-mono text-mono-label leading-[1.5] text-text-muted">
          <bdi>{specsLine(product.specs)}</bdi>
        </span>

        <div className="mt-auto border-t border-line-soft pt-2.5">
          <Price
            value={price}
            oldPrice={oldPrice}
            months={DEFAULT_INSTALLMENT_MONTHS}
            size={isHome ? 'md' : 'sm'}
            monthsLabel={isHome ? t('common:price.months') : undefined}
          />
        </div>

        <div className="flex gap-2 [&>:first-child]:flex-1">
          <Button onClick={onAddToCart} disabled={outOfStock}>
            {outOfStock ? t('productCard.outOfStock') : t('productCard.addToCart')}
          </Button>
          <IconButton
            icon="compare"
            label={t('productCard.addToCompare')}
            pressed={inCompare}
            onClick={onToggleCompare}
          />
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
