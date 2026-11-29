import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import styles from './AccessorySuggestions.module.css';
import api from '../../utils/api';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../ui/Button';
import ErrorState from '../ui/ErrorState';
import SectionHeader from '../ui/SectionHeader';
import Skeleton from '../ui/Skeleton';

const SUGGESTIONS = 4;

/** "Complete the setup": accessories in stock that are not in the cart yet. */
function AccessorySuggestions({ excludeIds, onAdd }) {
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

  const suggestions = accessories
    .filter(({ id, stock }) => stock > 0 && !excludeIds.includes(id))
    .slice(0, SUGGESTIONS);
  if (suggestions.length === 0) return null;

  return (
    <section className={styles.section}>
      <SectionHeader title={t('accessories.title')} size="sm" />
      <ul className={styles.grid}>
        {suggestions.map((accessory) => (
          <li key={accessory.id} className={styles.tile}>
            <span className={styles.category}>
              {t(`accessories.category.${accessory.category}`)}
            </span>
            <span className={styles.name}>
              <bdi>{accessory.name}</bdi>
            </span>
            <span className={styles.price}>{formatPrice(accessory.price, i18n.language)}</span>
            <Button variant="outline" size="sm" onClick={() => onAdd(accessory)}>
              {t('accessories.add')}
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default AccessorySuggestions;
