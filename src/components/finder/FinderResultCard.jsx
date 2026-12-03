import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { DEFAULT_INSTALLMENT_MONTHS } from '../../constants/commerce';
import { productPath } from '../../constants/routes';
import { useAddToCart } from '../../hooks/useAddToCart';
import { toCartItem } from '../../utils/cartItem';
import { specsLine } from '../products/specsLine';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import Icon from '../ui/Icon';
import Price from '../ui/Price';
import ProductImage from '../ui/ProductImage';

/** The values a reason can name, from the laptop's specs (finder:reasons.*). */
function reasonValues(product, budget) {
  const { specs } = product;
  return {
    ...specs,
    storage: specs.storage >= 1024 ? `${specs.storage / 1024} TB` : `${specs.storage} GB`,
    score: (product.valueScore / 10).toFixed(1),
    budget,
  };
}

/** One ranked laptop of the short list: rank, image, match %, why it fits, price, actions. */
function FinderResultCard({ rank, result, budget }) {
  const { t } = useTranslation('finder');
  const addToCart = useAddToCart();
  const { product, match, reasons } = result;
  const values = reasonValues(product, budget);
  const isBest = rank === 1;

  return (
    <article
      className={`grid gap-5 rounded-lg border bg-surface p-5 md:grid-cols-[96px_200px_minmax(0,1fr)] ${isBest ? 'border-ink shadow-selected' : 'border-line'}`}
    >
      <div className="flex items-center gap-3 md:flex-col md:items-start">
        <span className="font-mono text-h3 text-ink">{String(rank).padStart(2, '0')}</span>
        {isBest && <Badge tone="ink">{t('results.best')}</Badge>}
      </div>
      <ProductImage
        src={product.images?.[0]}
        className="aspect-[16/10] w-full rounded-md bg-surface-media object-contain p-3"
      />
      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex items-center justify-between gap-3 font-mono text-mono-label uppercase">
          <span className="text-text-muted">{product.brand}</span>
          <span className="font-semibold text-success">{t('results.match', { match })}</span>
        </div>
        <h3 className="text-card-title leading-card-title font-semibold">
          <Link to={productPath(product.id)} className="text-ink hover:text-blue-hover">
            <bdi>{product.name}</bdi>
          </Link>
        </h3>
        <p className="font-mono text-mono-label text-text-muted">
          <bdi>{specsLine(product.specs)}</bdi>
        </p>
        <ul className="m-0 mt-2 flex list-none flex-col gap-1.5 p-0">
          {reasons.map((reason) => (
            <li key={reason} className="flex items-start gap-2 text-ui text-text-body">
              <Icon
                name="check"
                size={16}
                strokeWidth={2.2}
                className="mt-0.5 flex-none text-success"
              />
              <span>{t(`reasons.${reason}`, values)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-4">
          <Price
            value={product.price}
            oldPrice={product.oldPrice}
            months={DEFAULT_INSTALLMENT_MONTHS}
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="quiet" to={productPath(product.id)}>
              {t('actions.view')}
            </Button>
            <Button
              disabled={!(product.stock > 0)}
              onClick={() =>
                addToCart(toCartItem(product, { specsLine: specsLine(product.specs) }))
              }
            >
              {t('actions.add')}
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default FinderResultCard;
