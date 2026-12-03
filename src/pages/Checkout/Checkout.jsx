import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import CheckoutOrder from '../../components/checkout/CheckoutOrder';
import PaymentStep from '../../components/checkout/PaymentStep';
import ReviewStep from '../../components/checkout/ReviewStep';
import ShippingStep from '../../components/checkout/ShippingStep';
import Button from '../../components/ui/Button';
import CheckoutStepper from '../../components/ui/CheckoutStepper';
import Container from '../../components/ui/Container';
import EmptyState from '../../components/ui/EmptyState';
import { PATHS } from '../../constants/routes';
import { useCheckout } from '../../hooks/useCheckout';
import { useToast } from '../../hooks/useToast';
import { clearCart } from '../../redux/cartSlice';
import api from '../../utils/api';
import { buildOrder } from '../../utils/buildOrder';
import { toOrderPayment, toOrderShipping } from '../../utils/checkoutOrder';

const STEPS = ['shipping', 'payment', 'review'];

function Checkout() {
  const { t } = useTranslation('checkout');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toast = useToast();
  const checkout = useCheckout();
  const { items, user, shipping, card, payment, totals } = checkout;

  const [step, setStep] = useState(0);
  const [moved, setMoved] = useState(false);
  const [placing, setPlacing] = useState(false);
  const headingRef = useRef(null);

  // A new step starts at the top, and screen readers hear its name.
  useEffect(() => {
    if (!moved) return;
    window.scrollTo(0, 0);
    headingRef.current?.focus();
  }, [step, moved]);

  const goTo = (next) => {
    setStep(next);
    setMoved(true);
  };

  if (items.length === 0) {
    return (
      <Container width="narrow" className="pt-6 pb-16">
        <h1 className="text-title-page leading-title-page font-semibold tracking-title-page">
          {t('title')}
        </h1>
        <EmptyState
          title={t('empty.title')}
          text={t('empty.description')}
          action={<Button to={PATHS.PRODUCTS}>{t('empty.button')}</Button>}
        />
      </Container>
    );
  }

  const orderShipping = toOrderShipping(shipping.values, t);
  const orderPayment = toOrderPayment(payment, card.values);

  // Saves the order (json-server answers with it), empties the cart and opens Order success.
  const placeOrder = async () => {
    setPlacing(true);
    const order = buildOrder({
      user,
      items,
      shipping: orderShipping,
      payment: orderPayment,
      totals,
    });
    try {
      const response = await api.post('/orders', order);
      navigate(PATHS.ORDER_SUCCESS, { replace: true, state: { order: response.data } });
      dispatch(clearCart());
    } catch {
      setPlacing(false);
      toast.show({ title: t('errors.placeOrder'), tone: 'error' });
    }
  };

  return (
    <div className="bg-surface-subtle">
      <Container width="narrow" className="pt-6 pb-16 md:pt-8">
        <h1 className="sr-only">{t('title')}</h1>
        <CheckoutStepper steps={STEPS.map((name) => t(`steps.${name}`))} current={step} />

        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px] xl:gap-8">
          <section
            className="rounded-lg border border-line bg-surface p-4.5 md:p-7"
            aria-labelledby="checkout-step-title"
          >
            <h2 id="checkout-step-title" ref={headingRef} tabIndex={-1} className="sr-only">
              {t(`steps.${STEPS[step]}`)}
            </h2>

            {step === 0 && (
              <ShippingStep
                form={shipping}
                subtotal={totals.subtotal}
                express={checkout.express}
                expressAvailable={checkout.expressAvailable}
                onExpressChange={checkout.setExpress}
                onContinue={() => goTo(1)}
              />
            )}
            {step === 1 && (
              <PaymentStep
                payment={payment}
                onPaymentChange={checkout.setPayment}
                card={card}
                total={totals.total}
                cashAvailable={checkout.cashAvailable}
                onBack={() => goTo(0)}
                onContinue={() => goTo(2)}
              />
            )}
            {step === 2 && (
              <ReviewStep
                shipping={orderShipping}
                express={checkout.express}
                shippingFee={totals.shipping}
                payment={payment}
                cardLast4={orderPayment.last4}
                total={totals.total}
                placing={placing}
                onEdit={goTo}
                onPlace={placeOrder}
              />
            )}
          </section>

          <CheckoutOrder items={items} totals={totals} />
        </div>
      </Container>
    </div>
  );
}

export default Checkout;
