import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import styles from './Checkout.module.css';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import { EXPRESS_FEE } from '../../constants/commerce';
import { PATHS } from '../../constants/routes';
import { useCheckout } from '../../hooks/useCheckout';
import { clearCart } from '../../redux/cartSlice';
import { buildOrder } from '../../utils/buildOrder';
import { canPayCash } from '../../utils/canPayCash';
import { formatPrice } from '../../utils/formatPrice';
import { validateShipping } from '../../utils/validateShipping';

function Checkout() {
  const { t, i18n } = useTranslation('checkout');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { items, shipping, express, expressAvailable, totals, setExpress, updateShipping } =
    useCheckout();

  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const money = (value) => formatPrice(value, i18n.language);
  const cashAvailable = canPayCash(totals.total);

  const handleChange = (field, value) => {
    updateShipping(field, value);
    setErrors((current) => ({ ...current, [field]: null }));
    setIsValid(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const error = validateShipping(shipping);

    if (error) {
      setErrors({ [error.field]: error.errorKey });
      setIsValid(false);
      return;
    }

    if (paymentMethod === 'cash' && !cashAvailable) {
      setErrors({ payment: 'payment.cashUnavailable' });
      setIsValid(false);
      return;
    }

    setErrors({});
    setIsValid(true);
    setIsPlacingOrder(true);

    // Simulate order placement
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const order = buildOrder({
      user: { id: 'demo-user-1' },
      items,
      shipping,
      payment: { method: paymentMethod },
      totals,
    });

    dispatch(clearCart());
    setIsPlacingOrder(false);
    setOrderPlaced(true);

    // Navigate to order success page
    navigate(PATHS.ORDER_SUCCESS, { state: { order } });
  };

  if (items.length === 0) {
    return (
      <main className={styles.page}>
        <Container>
          <h1>{t('empty.title')}</h1>
          <p>{t('empty.description')}</p>
          <Button to={PATHS.PRODUCTS}>{t('empty.button')}</Button>
        </Container>
      </main>
    );
  }

  const renderError = (field) =>
    errors[field] && <small className={styles.error}>{t(errors[field])}</small>;

  return (
    <main className={styles.page}>
      <Container>
        <Breadcrumbs
          items={[
            { label: t('breadcrumb.home'), to: PATHS.HOME },
            { label: t('breadcrumb.cart'), to: PATHS.CART },
            { label: t('breadcrumb.checkout') },
          ]}
        />

        <h1 className={styles.title}>{t('title')}</h1>

        {!orderPlaced ? (
          <div className={styles.layout}>
            <section className={styles.formSection}>
              <form onSubmit={handleSubmit}>
                <h2>{t('shipping.title')}</h2>

                <div className={styles.form}>
                  <label>
                    {t('shipping.fullName')}
                    <input
                      type="text"
                      value={shipping.fullName}
                      onChange={(event) => handleChange('fullName', event.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                    />
                    {renderError('fullName')}
                  </label>

                  <label>
                    {t('shipping.phone')}
                    <input
                      type="tel"
                      value={shipping.phone}
                      onChange={(event) => handleChange('phone', event.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {renderError('phone')}
                  </label>

                  <label>
                    {t('shipping.city')}
                    <select
                      value={shipping.city}
                      onChange={(event) => handleChange('city', event.target.value)}
                      aria-invalid={Boolean(errors.city)}
                    >
                      <option value="">{t('shipping.selectCity')}</option>
                      <option value="Cairo">{t('cities.cairo')}</option>
                      <option value="Giza">{t('cities.giza')}</option>
                      <option value="Alexandria">{t('cities.alexandria')}</option>
                      <option value="Other">{t('cities.other')}</option>
                    </select>
                    {renderError('city')}
                  </label>

                  <label>
                    {t('shipping.address')}
                    <textarea
                      value={shipping.address}
                      onChange={(event) => handleChange('address', event.target.value)}
                      aria-invalid={Boolean(errors.address)}
                    />
                    {renderError('address')}
                  </label>
                </div>

                <div className={styles.delivery}>
                  <h2>{t('delivery.title')}</h2>

                  <label className={styles.deliveryOption}>
                    <input
                      type="radio"
                      name="delivery"
                      checked={!express}
                      onChange={() => setExpress(false)}
                    />
                    <span>{t('delivery.standard')}</span>
                    <strong>{money(totals.shipping - (express ? EXPRESS_FEE : 0))}</strong>
                  </label>

                  <label
                    className={`${styles.deliveryOption} ${!expressAvailable ? styles.disabled : ''}`}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      checked={express}
                      disabled={!expressAvailable}
                      onChange={() => setExpress(true)}
                    />

                    <span>
                      {t('delivery.express')}
                      {!expressAvailable && <small>{t('delivery.unavailable')}</small>}
                    </span>

                    <strong>{money(EXPRESS_FEE)}</strong>
                  </label>
                </div>

                <div className={styles.payment}>
                  <h2>{t('payment.title')}</h2>

                  <label className={styles.paymentOption}>
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                    />
                    <span>{t('payment.card')}</span>
                  </label>

                  <label
                    className={`${styles.paymentOption} ${!cashAvailable ? styles.disabled : ''}`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="cash"
                      checked={paymentMethod === 'cash'}
                      disabled={!cashAvailable}
                      onChange={() => setPaymentMethod('cash')}
                    />
                    <span>
                      {t('payment.cash')}
                      {!cashAvailable && <small>{t('payment.cashUnavailable')}</small>}
                    </span>
                  </label>
                </div>

                {isValid && <p className={styles.success}>{t('shipping.valid')}</p>}

                <button type="submit" className={styles.continueButton} disabled={isPlacingOrder}>
                  {isPlacingOrder ? t('processing') : t('placeOrder')}
                </button>
              </form>
            </section>

            <aside className={styles.summary}>
              <h2>{t('summary.title')}</h2>

              {items.map((item) => (
                <div className={styles.summaryItem} key={item.key}>
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <strong>{money(item.price * item.quantity)}</strong>
                </div>
              ))}

              <div className={styles.summaryRow}>
                <span>{t('summary.subtotal')}</span>
                <strong>{money(totals.products)}</strong>
              </div>

              {totals.warranty > 0 && (
                <div className={styles.summaryRow}>
                  <span>{t('summary.warranty')}</span>
                  <strong>{money(totals.warranty)}</strong>
                </div>
              )}

              <div className={styles.summaryRow}>
                <span>{t('summary.shipping')}</span>
                <strong>{money(totals.shipping)}</strong>
              </div>

              {totals.discount > 0 && (
                <div className={styles.summaryRow}>
                  <span>{t('summary.discount')}</span>
                  <strong>-{money(totals.discount)}</strong>
                </div>
              )}

              <div className={styles.total}>
                <span>{t('summary.total')}</span>
                <strong>{money(totals.total)}</strong>
              </div>
            </aside>
          </div>
        ) : (
          <p className={styles.successMessage}>{t('success')}</p>
        )}
      </Container>
    </main>
  );
}

export default Checkout;
