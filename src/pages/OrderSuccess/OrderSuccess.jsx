import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import { PATHS } from '../../constants/routes';
import { formatPrice } from '../../utils/formatPrice';

// Title of each section, over a thin line.
const H2 = 'mb-4 border-b border-line pb-2 text-h3';

function OrderSuccess() {
  const { t, i18n } = useTranslation('orderSuccess');
  const location = useLocation();
  const order = location.state?.order;

  const money = (value) => formatPrice(value, i18n.language);

  if (!order) {
    return (
      <Container className="max-w-175! pt-6 pb-16">
        <Breadcrumbs
          items={[
            { label: t('breadcrumb.home'), to: PATHS.HOME },
            { label: t('breadcrumb.orderSuccess') },
          ]}
        />
        <div className="p-12 text-center">
          <h1 className="mb-4">{t('title')}</h1>
          <p className="mb-6 text-text-muted">No order details available.</p>
          <div className="mt-8 flex flex-wrap gap-4 max-[601px]:flex-col">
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
    <Container className="max-w-175! pt-6 pb-16">
      <Breadcrumbs
        items={[
          { label: t('breadcrumb.home'), to: PATHS.HOME },
          { label: t('breadcrumb.orderSuccess') },
        ]}
      />

      <header className="mb-8 border-b border-ink pt-6 pb-4">
        <h1 className="mb-4 text-title-page leading-title-page font-semibold tracking-title-page">
          {t('title')}
        </h1>
        <p className="text-ui text-text-muted">
          {t('orderId')}: <strong>{order.id}</strong>
        </p>
        <p className="mt-1 text-small text-text-muted">
          {t('date')}:{' '}
          {new Date(order.createdAt).toLocaleDateString(i18n.language, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
        <span className="mt-4 inline-block rounded-full px-3 py-1 text-small font-semibold text-success">
          {t('status')}: {t(`status${order.status}`) ?? order.status}
        </span>
      </header>

      <section className="mb-8">
        <h2 className={H2}>{t('items')}</h2>
        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {order.items.map((item) => (
            <li
              key={item.productId}
              className="flex flex-wrap gap-4 rounded-lg border border-line bg-surface p-4 max-[601px]:flex-col"
            >
              <span className="min-w-50 flex-1 font-medium">
                {item.name} × {item.quantity}
              </span>
              {item.options && (
                <span className="min-w-50 flex-1 text-small text-text-muted">
                  {Object.entries(item.options)
                    .map(([key, value]) => `${t(`options.${key}`)}: ${value}`)
                    .join(', ')}
                </span>
              )}
              <strong className="text-price-line font-semibold whitespace-nowrap">
                {money(item.price * item.quantity)}
              </strong>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className={H2}>{t('shipping')}</h2>
        <address className="leading-[1.8] text-text-body not-italic">
          <p>{order.shipping.fullName}</p>
          <p>{order.shipping.phone}</p>
          <p>
            {order.shipping.address}, {order.shipping.city}
          </p>
        </address>
      </section>

      <section className="mb-8">
        <h2 className={H2}>{t('payment')}</h2>
        <p>{t(`payment${order.payment.method === 'card' ? 'Card' : 'Cash'}`)}</p>
      </section>

      <section className="rounded-lg border border-line bg-surface p-6">
        <h2>{t('totals')}</h2>
        <dl className="m-0 flex flex-col gap-3">
          <div className="flex justify-between gap-4 py-2 last:mt-2 last:border-t last:border-line last:pt-4 last:text-h3">
            <dt className="text-text-muted">{t('subtotal')}</dt>
            <dd className="font-semibold">{money(order.totals.subtotal)}</dd>
          </div>
          <div className="flex justify-between gap-4 py-2 last:mt-2 last:border-t last:border-line last:pt-4 last:text-h3">
            <dt className="text-text-muted">{t('shipping')}</dt>
            <dd className="font-semibold">{money(order.totals.shipping)}</dd>
          </div>
          {order.totals.discount > 0 && (
            <div className="flex justify-between gap-4 py-2 last:mt-2 last:border-t last:border-line last:pt-4 last:text-h3">
              <dt className="text-text-muted">{t('discount')}</dt>
              <dd className="font-semibold text-success">−{money(order.totals.discount)}</dd>
            </div>
          )}
          <div className="flex justify-between gap-4 py-2 last:mt-2 last:border-t last:border-line last:pt-4 last:text-h3">
            <dt className="text-text-muted">{t('total')}</dt>
            <dd className="font-semibold">
              <strong>{money(order.totals.total)}</strong>
            </dd>
          </div>
        </dl>
      </section>

      <div className="mt-8 flex flex-wrap gap-4 max-[601px]:flex-col">
        <Button to={PATHS.ORDERS}>{t('actions.viewOrders')}</Button>
        <Button variant="outline" to={PATHS.PRODUCTS}>
          {t('actions.continueShopping')}
        </Button>
      </div>
    </Container>
  );
}

export default OrderSuccess;
