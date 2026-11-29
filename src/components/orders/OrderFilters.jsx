import { useTranslation } from 'react-i18next';

import styles from './OrderFilters.module.css';
import { countOrders, ORDER_FILTER_KEYS } from '../../utils/orders';
import Input from '../ui/Input';
import SegmentedControl from '../ui/SegmentedControl';

/** Search and status chips of My orders. */
function OrderFilters({ orders, filter, query, onFilterChange, onQueryChange }) {
  const { t } = useTranslation('orders');

  return (
    <div className={styles.filters}>
      <Input
        id="order-search"
        type="search"
        label={t('search')}
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
      <SegmentedControl
        variant="chips"
        ariaLabel={t('filter.label')}
        options={ORDER_FILTER_KEYS.map((key) => ({
          value: key,
          label: t(`filter.${key}`),
          count: countOrders(orders, key),
        }))}
        value={filter}
        onChange={onFilterChange}
      />
    </div>
  );
}

export default OrderFilters;
