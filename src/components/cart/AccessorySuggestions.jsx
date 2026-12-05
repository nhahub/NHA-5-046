import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { accessorySuggestions } from '../../utils/accessorySuggestions';
import api from '../../utils/api';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../ui/Button';
import ErrorState from '../ui/ErrorState';
import Skeleton from '../ui/Skeleton';

/**
 * "Complete the setup": one accessory per category the cart does not have yet, sized for its
 * largest laptop ("FITS 16" LAPTOPS"). Hidden when there is nothing to suggest.
 */
function AccessorySuggestions({ items, onAdd }) {
  const { t, i18n } = useTranslation('cart');
  const [accessories, setAccessories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;

    const getAccessories = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await api.get('/accessories');
        if (!ignore) setAccessories(response.data);
      } catch {
        if (!ignore) setError(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    getAccessories();
    return () => {
      ignore = true;
    };
  }, [reload]);

  if (loading) return <Skeleton height={160} />;
  if (error) return <ErrorState onRetry={() => setReload((count) => count + 1)} />;

  const { suggestions, screen } = accessorySuggestions(accessories, items);
  if (suggestions.length === 0) return null;

  return (
    <section className="flex flex-col gap-4" aria-labelledby="cart-accessories-title">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink pb-3">
        <h2 id="cart-accessories-title" className="text-h3 font-semibold">
          {t('accessories.title')}
        </h2>
        {screen && (
          <span className="font-mono text-mono-label text-text-muted uppercase">
            {t('accessories.fits', { size: screen })}
          </span>
        )}
      </div>
      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 xl:grid-cols-4">
        {suggestions.map((accessory) => (
          <li
            key={accessory.id}
            className="flex min-w-0 flex-col gap-2 rounded-lg border border-line p-3.5"
          >
            <span className="font-mono text-mono-xs text-text-muted uppercase">
              {t(`accessories.category.${accessory.category}`)}
            </span>
            <span className="text-ui leading-[1.3] font-semibold">
              <bdi>{accessory.name}</bdi>
            </span>
            <span className="mt-auto text-body font-semibold">
              {formatPrice(accessory.price, i18n.language)}
            </span>
            <Button
              variant="outline"
              size="sm"
              aria-label={t('accessories.addLabel', { name: accessory.name })}
              onClick={() => onAdd(accessory)}
            >
              {t('accessories.add')}
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default AccessorySuggestions;
