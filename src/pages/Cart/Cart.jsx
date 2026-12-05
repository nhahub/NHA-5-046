import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import AccessorySuggestions from '../../components/cart/AccessorySuggestions';
import CartLine from '../../components/cart/CartLine';
import CartSummary from '../../components/cart/CartSummary';
import PromoCode from '../../components/cart/PromoCode';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import EmptyState from '../../components/ui/EmptyState';
import { DEFAULT_INSTALLMENT_MONTHS } from '../../constants/commerce';
import { PATHS } from '../../constants/routes';
import { useAddToCart } from '../../hooks/useAddToCart';
import { useToast } from '../../hooks/useToast';
import {
  removeItem,
  selectCartCount,
  selectCartItems,
  selectPromoCode,
  setQuantity,
} from '../../redux/cartSlice';
import { selectWishlistItems, toggleWishlist } from '../../redux/wishlistSlice';
import { toCartItem } from '../../utils/cartItem';
import { calcCartTotals } from '../../utils/cartTotals';

/** Cart (Figma): the lines and "Complete the setup", the order summary beside them. */
function Cart() {
  const { t } = useTranslation('cart');
  const dispatch = useDispatch();
  const toast = useToast();
  const addToCart = useAddToCart();
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const promoCode = useSelector(selectPromoCode);
  const wishlist = useSelector(selectWishlistItems);
  const totals = calcCartTotals(items, { promoCode });

  // Saves the laptop (unless it is saved already) and takes the line out of the cart.
  const moveToWishlist = (item) => {
    if (!wishlist.some((saved) => saved.productId === item.productId)) {
      dispatch(toggleWishlist({ productId: item.productId, price: item.basePrice ?? item.price }));
    }
    dispatch(removeItem(item.key));
    toast.show({ title: t('line.moved', { name: item.name }) });
  };

  return (
    <Container className="pt-8 pb-16">
      <header className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b border-ink pb-4">
        <div>
          <h1 className="text-title-page leading-title-page font-semibold tracking-title-page">
            {t('title')}
          </h1>
          <p className="m-0 mt-1 font-mono text-mono-label text-text-muted uppercase">
            {t('itemCount', { count })}
            {count > 0 && ` · ${t('step')}`}
          </p>
        </div>
        <Link to={PATHS.PRODUCTS} className="text-ui font-semibold">
          <span className="inline-block rtl:-scale-x-100" aria-hidden="true">
            ←
          </span>{' '}
          {t('continueShopping')}
        </Link>
      </header>

      {items.length === 0 ? (
        <EmptyState
          title={t('empty.title')}
          text={t('empty.description')}
          action={<Button to={PATHS.PRODUCTS}>{t('empty.button')}</Button>}
        />
      ) : (
        <div className="mt-2 grid grid-cols-[minmax(0,1fr)] items-start gap-x-10 gap-y-10 xl:grid-cols-[minmax(0,1fr)_384px]">
          <div className="flex min-w-0 flex-col gap-12">
            <div>
              {items.map((item) => (
                <CartLine
                  key={item.key}
                  item={item}
                  onQuantityChange={(quantity) =>
                    dispatch(setQuantity({ key: item.key, quantity }))
                  }
                  onRemove={() => dispatch(removeItem(item.key))}
                  onMoveToWishlist={() => moveToWishlist(item)}
                />
              ))}
            </div>

            <AccessorySuggestions
              items={items}
              onAdd={(accessory) => addToCart(toCartItem(accessory))}
            />
          </div>

          <CartSummary
            totals={totals}
            plain
            months={DEFAULT_INSTALLMENT_MONTHS}
            note={t('summary.secure')}
            methods={t('summary.methods')}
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
