import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import ProductCard from './ProductCard';
import { useProductCardActions } from '../../hooks/useProductCardActions';
import api from '../../utils/api';
import { getSimilarProducts } from '../../utils/similarProducts';

/** Four laptops close to this one: same tags first, then the nearest price. Hidden until loaded. */
export function SimilarLaptops({ currentProduct }) {
  const { t } = useTranslation('catalog');
  const [products, setProducts] = useState([]);
  const cardProps = useProductCardActions();

  useEffect(() => {
    let ignore = false;

    const getProducts = async () => {
      try {
        const response = await api.get('/products');
        if (!ignore) setProducts(response.data);
      } catch {
        // Without the list the section is simply not shown.
      }
    };

    getProducts();
    return () => {
      ignore = true;
    };
  }, []);

  const similar = getSimilarProducts(currentProduct, products, 4);

  if (similar.length === 0) return null;

  return (
    <section className="mt-14 border-t border-line pt-10">
      <h2 className="mb-6 text-h2 leading-h2 font-semibold tracking-h2 text-ink">
        {t('similar.title')}
      </h2>

      <div className="grid grid-cols-2 gap-3 md:gap-6 xl:grid-cols-4">
        {similar.map((product) => (
          <ProductCard key={product.id} product={product} {...cardProps(product)} />
        ))}
      </div>
    </section>
  );
}

export default SimilarLaptops;
