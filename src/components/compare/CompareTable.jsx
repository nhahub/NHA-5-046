import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { PATHS, productPath } from '../../constants/routes';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../ui/Button';
import IconButton from '../ui/IconButton';
import ProductImage from '../ui/ProductImage';

// The label column stays put while the laptops scroll sideways (tablet and phone): 110 / 150 / 200 px.
const LABEL_COL = 'sticky start-0 z-1 w-27.5 min-w-27.5 bg-surface md:w-37.5 xl:w-50';
const ROW_LABEL = `${LABEL_COL} py-3.5 pe-3 text-start align-middle font-mono text-mono-label font-normal text-text-muted uppercase`;
const CELL = 'min-w-50 border-s border-line px-3 py-3.5 text-start align-middle';
// The stronger value: tinted, bold, a blue bar on the start side (also in Arabic).
const STRONG = `${CELL} bg-highlight font-semibold shadow-value rtl:shadow-[inset_-3px_0_0_var(--color-blue)]`;

/** The laptops side by side: a product row, then the spec rows in groups. */
function CompareTable({ products, groups, differencesOnly, onRemove, onAdd }) {
  const { t, i18n } = useTranslation('compare');

  return (
    <div className="overflow-x-auto border-t border-ink">
      <table className="w-full border-collapse border-b border-line text-ui">
        <thead>
          <tr className="border-b border-ink">
            <th scope="col" className={`${LABEL_COL} pe-3 pb-5 text-start align-bottom`}>
              <span className="sr-only">{t('specification')}</span>
              <Link to={PATHS.PRODUCTS} className="text-small font-semibold">
                {t('addFromCatalog')}
              </Link>
            </th>
            {products.map((product) => (
              <th
                key={product.id}
                scope="col"
                className="min-w-50 border-s border-line px-3 pt-5 pb-5 text-start align-top font-normal"
              >
                <div className="relative">
                  <ProductImage
                    src={product.images?.[0]}
                    className="aspect-[16/10] w-full rounded-md bg-surface-media object-contain p-3"
                  />
                  <IconButton
                    icon="close"
                    size="sm"
                    label={t('actions.remove', { name: product.name })}
                    onClick={() => onRemove(product.id)}
                    className="absolute end-2 top-2"
                  />
                </div>
                <p className="mt-3 font-mono text-mono-label text-text-muted uppercase">
                  {product.brand}
                </p>
                <Link
                  to={productPath(product.id)}
                  className="mt-1 block text-card-title leading-card-title font-semibold text-ink hover:text-blue-hover"
                >
                  <bdi>{product.name}</bdi>
                </Link>
                <p className="mt-1 text-price leading-price font-semibold text-ink">
                  {formatPrice(product.price, i18n.language)}
                </p>
                <Button
                  fullWidth
                  className="mt-3"
                  disabled={!(product.stock > 0)}
                  onClick={() => onAdd(product)}
                >
                  {product.stock > 0 ? t('actions.addToCart') : t('actions.outOfStock')}
                </Button>
              </th>
            ))}
          </tr>
        </thead>

        {groups.map((group) => {
          const rows = differencesOnly ? group.rows.filter((row) => !row.same) : group.rows;
          if (rows.length === 0) return null;
          return (
            <tbody key={group.id}>
              <tr>
                <th
                  scope="rowgroup"
                  colSpan={products.length + 1}
                  className="pt-7 pb-2 text-start font-mono text-mono-label font-normal text-blue uppercase"
                >
                  <span className="sticky start-0">{t(`groups.${group.id}`)}</span>
                </th>
              </tr>
              {rows.map((row) => (
                <tr key={row.id} className="border-t border-line">
                  <th scope="row" className={ROW_LABEL}>
                    {t(`rows.${row.id}`)}
                  </th>
                  {row.cells.map((cell, index) => (
                    <td key={products[index].id} className={cell.strong ? STRONG : CELL}>
                      <bdi>{cell.text}</bdi>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          );
        })}
      </table>
    </div>
  );
}

export default CompareTable;
