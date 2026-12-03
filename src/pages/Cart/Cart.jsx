import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import AccessorySuggestions from '../../components/cart/AccessorySuggestions';
import CartLine from '../../components/cart/CartLine';
import CartSummary from '../../components/cart/CartSummary';
import FreeShippingProgress from '../../components/cart/FreeShippingProgress';
import PromoCode from '../../components/cart/PromoCode';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import EmptyState from '../../components/ui/EmptyState';
import { PATHS } from '../../constants/routes';
import { useAddToCart } from '../../hooks/useAddToCart';
import {
  clearCart,
  removeItem,
  selectCartCount,
  selectCartItems,
  selectPromoCode,
  setQuantity,
} from '../../redux/cartSlice';
import { toCartItem } from '../../utils/cartItem';
import { calcCartTotals } from '../../utils/cartTotals';

function Cart() {
  const { t } = useTranslation('cart');
  const dispatch = useDispatch();
  const addToCart = useAddToCart();
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const promoCode = useSelector(selectPromoCode);
  const totals = calcCartTotals(items, { promoCode });

  return (
    <Container className="pt-6 pb-16">
      <Breadcrumbs
        items={[{ label: t('breadcrumb.home'), to: PATHS.HOME }, { label: t('breadcrumb.cart') }]}
      />

      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pt-6 pb-4">
        <div>
          <h1 className="text-title-page leading-title-page font-semibold tracking-title-page">
            {t('title')}
          </h1>
          <p className="font-mono text-mono-label text-text-muted uppercase">
            {t('itemCount', { count })}
          </p>
        </div>
        {items.length > 0 && (
          <Button variant="danger" onClick={() => dispatch(clearCart())}>
            {t('clearCart')}
          </Button>
        )}
      </header>

      {items.length === 0 ? (
        <EmptyState
          title={t('empty.title')}
          text={t('empty.description')}
          action={<Button to={PATHS.PRODUCTS}>{t('empty.button')}</Button>}
        />
      ) : (
        <div className="mt-4 grid grid-cols-[minmax(0,1fr)] items-start gap-8 xl:grid-cols-[minmax(0,1fr)_384px]">
          <div className="flex min-w-0 flex-col gap-6">
            <div>
              {items.map((item) => (
                <CartLine
                  key={item.key}
                  item={item}
                  onQuantityChange={(quantity) =>
                    dispatch(setQuantity({ key: item.key, quantity }))
                  }
                  onRemove={() => dispatch(removeItem(item.key))}
                />
              ))}
            </div>

            <Link to={PATHS.PRODUCTS} className="self-start font-semibold">
              {t('continueShopping')}
            </Link>

            <FreeShippingProgress subtotal={totals.subtotal} />

            <AccessorySuggestions
              excludeIds={items.map((item) => item.productId)}
              onAdd={(accessory) => addToCart(toCartItem(accessory))}
            />
          </div>

          <CartSummary
            totals={totals}
            note={t('summary.secure')}
            action={
              <Button to={PATHS.CHECKOUT} size="xl" fullWidth>
                {t('summary.checkout')}
              </Button>
            }
          >
            <PromoCode subtotal={totals.subtotal} />
          </CartSummary>
        </div>
      )}
    </Container>
  );
}

export default Cart;
