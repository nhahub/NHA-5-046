import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import styles from './CancelOrder.module.css';
import { CANCELLABLE_STATUSES, ORDER_STATUS } from '../../constants/orderStatus';
import api from '../../utils/api';
import ConfirmButton from '../ui/ConfirmButton';

/**
 * Cancel button of an order that was not packed yet.
 * The store never deletes an order: cancelling changes its status (PATCH).
 * onCancelled receives the updated order so the page can show it.
 */
function CancelOrder({ order, onCancelled }) {
  const { t } = useTranslation('orders');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  if (!CANCELLABLE_STATUSES.includes(order.status)) return null;

  const cancelOrder = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await api.patch(`/orders/${order.id}`, {
        status: ORDER_STATUS.CANCELLED,
      });
      onCancelled(response.data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <ConfirmButton
        label={t('cancel.action')}
        question={t('cancel.question')}
        confirmLabel={t('cancel.confirm')}
        loading={loading}
        onConfirm={cancelOrder}
      />
      {error && (
        <p className={styles.error} role="alert">
          {t('cancel.error')}
        </p>
      )}
    </div>
  );
}

export default CancelOrder;
