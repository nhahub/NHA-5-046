import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';

import SuccessDelivery from '../../components/checkout/SuccessDelivery';
import SuccessItems from '../../components/checkout/SuccessItems';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import EmptyState from '../../components/ui/EmptyState';
import Icon from '../../components/ui/Icon';
import OrderTracker from '../../components/ui/OrderTracker';
import { PATHS } from '../../constants/routes';
import { selectCurrentUser } from '../../redux/authSlice';
import { calcShipping } from '../../utils/cartTotals';
import { deliveryDate } from '../../utils/checkoutOrder';
import { formatDate, formatDay } from '../../utils/formatDate';

/** m•••@example.com: enough to recognise the address, not to read it. */
const maskEmail = (email) => email.replace(/^(.)[^@]*/, '$1•••');
/** 010 •••• 4455 */
const maskPhone = (phone) => `${phone.slice(0, 3)} •••• ${phone.slice(-4)}`;

/** The page Checkout opens with the saved order (router state). */
function OrderSuccess() {
  const { t, i18n } = useTranslation('orderSuccess');
  const lang = i18n.language;
  const user = useSelector(selectCurrentUser);
  const order = useLocation().state?.order;

  // Opened directly or reloaded: the order is not in the router state any more.
  if (!order) {
    return (
      <Container width="slim" className="pt-10 pb-16">
        <h1 className="mb-6 text-title-page leading-title-page font-semibold tracking-title-page">
          {t('missing.title')}
        </h1>
        <EmptyState
          title={t('missing.subtitle')}
          text={t('missing.text')}
          action={<Button to={PATHS.ORDERS}>{t('actions.viewOrders')}</Button>}
        />
      </Container>
    );
  }

  // Express costs more than the standard fee for this subtotal.
  const express = order.totals.shipping > calcShipping(order.totals.subtotal);
  const arrives = formatDay(deliveryDate(express, new Date(order.createdAt)), lang);
  const phone = maskPhone(order.shipping.phone);

  const steps = [
    {
      status: t('tracker.done'),
      title: t('tracker.placed'),
      note: formatDay(order.createdAt, lang),
    },
    { status: t('tracker.next'), title: t('tracker.packed'), note: t('tracker.packedNote') },
    { status: '–', title: t('tracker.courier'), note: t('tracker.courierNote') },
    {
      status: t('tracker.estimate'),
      title: t('tracker.delivered'),
      note: t('tracker.deliveredNote', { date: arrives }),
    },
  ];

  return (
    <Container width="slim" className="pt-10 pb-16">
      <header className="grid grid-cols-[48px_minmax(0,1fr)] gap-x-4 gap-y-2">
        <span className="flex size-12 items-center justify-center rounded-full bg-ink text-surface">
          <Icon name="check" size={22} strokeWidth={2.4} />
        </span>
        <div className="flex min-w-0 flex-col gap-2">
          <p className="font-mono text-mono-label text-text-muted uppercase">
            {t('eyebrow', { id: order.id, date: formatDate(order.createdAt, lang) })}
          </p>
          {/* Phones: the smaller title of the Figma mobile frame. */}
          <h1 className="text-h2-sm leading-h2-sm font-semibold tracking-h2-sm md:text-title-page md:leading-title-page md:tracking-title-page">
            {t('title', { name: order.shipping.fullName.split(' ')[0] })}
          </h1>
          <p className="text-lead leading-lead text-text-body">
            {user?.email
              ? t('lead', { email: maskEmail(user.email), phone })
              : t('leadPhone', { phone })}
          </p>
        </div>
      </header>

      <div className="mt-10">
        <OrderTracker steps={steps} current={0} complete label={t('tracker.label')} />
      </div>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-start gap-6 md:grid-cols-2">
        <SuccessItems order={order} />
        <SuccessDelivery order={order} />
      </div>

      <p className="mt-10 border-t border-line pt-5 text-small text-text-body">
        {t('help.before')} <Link to={PATHS.CONTACT}>{t('help.link')}</Link> {t('help.after')}
      </p>
    </Container>
  );
}

export default OrderSuccess;
