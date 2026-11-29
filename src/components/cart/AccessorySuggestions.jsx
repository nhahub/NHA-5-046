import { useTranslation } from 'react-i18next';

import styles from './AccessorySuggestions.module.css';
import { useGetAccessoriesQuery } from '../../api/accessoriesApi';
import { formatPrice } from '../../utils/formatPrice';
import Button from '../ui/Button';
import DataState from '../ui/DataState';
import SectionHeader from '../ui/SectionHeader';
import Skeleton from '../ui/Skeleton';

const SUGGESTIONS = 4;

/** "Complete the setup": accessories in stock that are not in the cart yet. */
function AccessorySuggestions({ excludeIds, onAdd }) {
  const { t, i18n } = useTranslation('cart');
  const result = useGetAccessoriesQuery();
  const pick = (accessories) =>
    accessories
      .filter(({ id, stock }) => stock > 0 && !excludeIds.includes(id))
      .slice(0, SUGGESTIONS);

  return (
    <DataState
      result={result}
      loading={<Skeleton height={160} />}
      isEmpty={(accessories) => pick(accessories ?? []).length === 0}
    >
      {(accessories) => (
        <section className={styles.section}>
          <SectionHeader title={t('accessories.title')} size="sm" />
          <ul className={styles.grid}>
            {pick(accessories).map((accessory) => (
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
      )}
    </DataState>
  );
}

export default AccessorySuggestions;
