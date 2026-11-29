import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

import styles from './OrderSuccess.module.css';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import { PATHS } from '../../constants/routes';
import { formatPrice } from '../../utils/formatPrice';

function OrderSuccess() {
  const { t, i18n } = useTranslation('orderSuccess');
  const location = useLocation();
  const order = location.state?.order;

  const money = (value) => formatPrice(value, i18n.language);

  if (!order) {
    return (
      <Container className={styles.page}>
        <Breadcrumbs
          items={[
            { label: t('breadcrumb.home'), to: PATHS.HOME },
            { label: t('breadcrumb.orderSuccess') },
          ]}
        />
        <div className={styles.empty}>
          <h1>{t('title')}</h1>
          <p>No order details available.</p>
          <div className={styles.actions}>
            <Button to={PATHS.ORDERS}>{t('actions.viewOrders')}</Button>
            <Button variant="outline" to={PATHS.PRODUCTS}>
              {t('actions.continueShopping')}
            </Button>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container className={styles.page}>
      <Breadcrumbs
        items={[
          { label: t('breadcrumb.home'), to: PATHS.HOME },
          { label: t('breadcrumb.orderSuccess') },
        ]}
      />

      <header className={styles.header}>
        <h1>{t('title')}</h1>
        <p className={styles.orderId}>
          {t('orderId')}: <strong>{order.id}</strong>
        </p>
        <p className={styles.orderDate}>
          {t('date')}:{' '}
          {new Date(order.createdAt).toLocaleDateString(i18n.language, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
        <span className={styles.status}>
          {t('status')}: {t(`status${order.status}`) ?? order.status}
        </span>
      </header>

      <section className={styles.section}>
        <h2>{t('items')}</h2>
        <ul className={styles.itemsList}>
          {order.items.map((item) => (
            <li key={item.productId} className={styles.item}>
              <span className={styles.itemName}>
                {item.name} × {item.quantity}
              </span>
              {item.options && (
                <span className={styles.itemOptions}>
                  {Object.entries(item.options)
                    .map(([key, value]) => `${t(`options.${key}`)}: ${value}`)
                    .join(', ')}
                </span>
              )}
              <strong className={styles.itemPrice}>{money(item.price * item.quantity)}</strong>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2>{t('shipping')}</h2>
        <address className={styles.address}>
          <p>{order.shipping.fullName}</p>
          <p>{order.shipping.phone}</p>
          <p>
            {order.shipping.address}, {order.shipping.city}
          </p>
        </address>
      </section>

      <section className={styles.section}>
        <h2>{t('payment')}</h2>
        <p>{t(`payment${order.payment.method === 'card' ? 'Card' : 'Cash'}`)}</p>
      </section>

      <section className={styles.totals}>
        <h2>{t('totals')}</h2>
        <dl className={styles.totalsList}>
          <div className={styles.totalRow}>
            <dt>{t('subtotal')}</dt>
            <dd>{money(order.totals.subtotal)}</dd>
          </div>
          <div className={styles.totalRow}>
            <dt>{t('shipping')}</dt>
            <dd>{money(order.totals.shipping)}</dd>
          </div>
          {order.totals.discount > 0 && (
            <div className={styles.totalRow}>
              <dt>{t('discount')}</dt>
              <dd className={styles.discount}>−{money(order.totals.discount)}</dd>
            </div>
          )}
          <div className={styles.totalRow}>
            <dt>{t('total')}</dt>
            <dd>
              <strong>{money(order.totals.total)}</strong>
            </dd>
          </div>
        </dl>
      </section>

      <div className={styles.actions}>
        <Button to={PATHS.ORDERS}>{t('actions.viewOrders')}</Button>
        <Button variant="outline" to={PATHS.PRODUCTS}>
          {t('actions.continueShopping')}
        </Button>
      </div>
    </Container>
  );
}

export default OrderSuccess;
