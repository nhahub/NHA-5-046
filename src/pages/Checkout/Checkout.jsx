import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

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

// The form box and the summary box. Their h2 keeps 20px below it.
const BOX =
  'rounded-lg border border-line bg-surface p-6 max-[601px]:p-4 [&_h2]:mx-0 [&_h2]:mt-0 [&_h2]:mb-5';

// Shipping fields: label above its control; on phones an invalid control gets a red border.
const FORM = [
  'grid gap-4',
  '[&_label]:grid [&_label]:gap-2 [&_label]:font-semibold',
  '[&_:is(input,select,textarea)]:w-full [&_:is(input,select,textarea)]:rounded-md [&_:is(input,select,textarea)]:border [&_:is(input,select,textarea)]:border-line [&_:is(input,select,textarea)]:bg-surface [&_:is(input,select,textarea)]:p-3 [&_:is(input,select,textarea)]:text-text',
  '[&_:is(input,select)]:min-h-12 [&_textarea]:min-h-25 [&_textarea]:resize-y',
  'max-[601px]:[&_[aria-invalid=true]]:border-[#dc2626]',
].join(' ');

// A delivery or payment choice: the text takes the free space, a note below it.
const OPTION =
  'mb-3 flex items-center justify-between gap-3 rounded-md border border-line p-4 [&_input]:accent-blue [&_small]:mt-1 [&_small]:block [&_small]:text-text-muted [&_span]:flex-1';

// Styled on phones only (up to 600px); wider screens show the browser button.
const CONTINUE =
  'max-[601px]:mt-5 max-[601px]:min-h-12 max-[601px]:w-full max-[601px]:cursor-pointer max-[601px]:rounded-md max-[601px]:border-none max-[601px]:bg-blue max-[601px]:p-3 max-[601px]:font-semibold max-[601px]:text-on-blue max-[601px]:hover:opacity-90';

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
      <main className="px-0 py-8 max-[601px]:pt-5">
        <Container>
          <h1>{t('empty.title')}</h1>
          <p>{t('empty.description')}</p>
          <Button to={PATHS.PRODUCTS}>{t('empty.button')}</Button>
        </Container>
      </main>
    );
  }

  const renderError = (field) =>
    errors[field] && (
      <small className="max-[601px]:text-ui max-[601px]:font-normal max-[601px]:text-[#dc2626]">
        {t(errors[field])}
      </small>
    );

  return (
    <main className="px-0 py-8 max-[601px]:pt-5">
      <Container>
        <Breadcrumbs
          items={[
            { label: t('breadcrumb.home'), to: PATHS.HOME },
            { label: t('breadcrumb.cart'), to: PATHS.CART },
            { label: t('breadcrumb.checkout') },
          ]}
        />

        <h1 className="my-6 [font-size:inherit]">{t('title')}</h1>

        {!orderPlaced ? (
          <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(280px,1fr)] items-start gap-8 max-[901px]:grid-cols-[1fr]">
            <section className={BOX}>
              <form onSubmit={handleSubmit}>
                <h2>{t('shipping.title')}</h2>

                <div className={FORM}>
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

                <div className="mt-8">
                  <h2>{t('delivery.title')}</h2>

                  <label className={`${OPTION} cursor-pointer`}>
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
                    className={`${OPTION} ${!expressAvailable ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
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

                <div className="mt-8">
                  <h2>{t('payment.title')}</h2>

                  <label className={`${OPTION} cursor-pointer`}>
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
                    className={`${OPTION} ${!cashAvailable ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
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

                {isValid && (
                  <p className="max-[601px]:mt-4 max-[601px]:text-[#16a34a]">
                    {t('shipping.valid')}
                  </p>
                )}

                <button type="submit" className={CONTINUE} disabled={isPlacingOrder}>
                  {isPlacingOrder ? t('processing') : t('placeOrder')}
                </button>
              </form>
            </section>

            <aside className={`${BOX} sticky top-6 max-[901px]:static`}>
              <h2>{t('summary.title')}</h2>

              {items.map((item) => (
                <div className="flex justify-between gap-3 py-3 text-ui" key={item.key}>
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <strong>{money(item.price * item.quantity)}</strong>
                </div>
              ))}

              <div className="flex justify-between gap-3 border-t border-line py-3">
                <span>{t('summary.subtotal')}</span>
                <strong>{money(totals.products)}</strong>
              </div>

              {totals.warranty > 0 && (
                <div className="flex justify-between gap-3 border-t border-line py-3">
                  <span>{t('summary.warranty')}</span>
                  <strong>{money(totals.warranty)}</strong>
                </div>
              )}

              <div className="flex justify-between gap-3 border-t border-line py-3">
                <span>{t('summary.shipping')}</span>
                <strong>{money(totals.shipping)}</strong>
              </div>

              {totals.discount > 0 && (
                <div className="flex justify-between gap-3 border-t border-line py-3">
                  <span>{t('summary.discount')}</span>
                  <strong>-{money(totals.discount)}</strong>
                </div>
              )}

              <div className="mt-3 flex justify-between gap-3 border-t-2 border-line py-3 text-h3">
                <span>{t('summary.total')}</span>
                <strong>{money(totals.total)}</strong>
              </div>
            </aside>
          </div>
        ) : (
          <p className="p-8 text-center text-h3 font-semibold text-success">{t('success')}</p>
        )}
      </Container>
    </main>
  );
}

export default Checkout;
