import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import WishlistCard from './WishlistCard';
import AccountLayout from '../../components/account/AccountLayout';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import ErrorState from '../../components/ui/ErrorState';
import Skeleton from '../../components/ui/Skeleton';
import { PATHS } from '../../constants/routes';
import { useProductCardActions } from '../../hooks/useProductCardActions';
import { selectWishlistItems, setPriceAlert } from '../../redux/wishlistSlice';
import api from '../../utils/api';

// One column on phones, two from the tablet width, three on desktop.
const GRID = 'm-0 grid list-none grid-cols-[minmax(0,1fr)] gap-5 p-0 md:grid-cols-2 xl:grid-cols-3';

function Wishlist() {
  const { t } = useTranslation('wishlist');
  const dispatch = useDispatch();
  const items = useSelector(selectWishlistItems);
  const actionsOf = useProductCardActions();
  const ids = items.map((item) => item.productId);
  // A text key, so the list loads again only when the saved ids change.
  const idsKey = ids.join(',');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    // json-server returns every product for an empty id list, so nothing is loaded then.
    if (!idsKey) return undefined;
    let ignore = false;

    const getProducts = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await api.get('/products', { params: { id: idsKey.split(',') } });
        if (!ignore) setProducts(response.data);
      } catch {
        if (!ignore) setError(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    getProducts();
    return () => {
      ignore = true;
    };
  }, [idsKey, reload]);

  return (
    <AccountLayout title={t('title')} meta={t('count', { count: items.length })}>
      {items.length === 0 ? (
        <EmptyState
          title={t('empty.title')}
          text={t('empty.text')}
          action={<Button to={PATHS.PRODUCTS}>{t('empty.action')}</Button>}
        />
      ) : loading ? (
        <div className={GRID} aria-busy="true">
          {ids.map((id) => (
            <Skeleton key={id} height={440} />
          ))}
        </div>
      ) : error ? (
        <ErrorState onRetry={() => setReload((count) => count + 1)} />
      ) : (
        <ul className={GRID}>
          {items.map((saved) => {
            const product = products.find(({ id }) => id === saved.productId);
            return (
              product && (
                <WishlistCard
                  key={product.id}
                  product={product}
                  saved={saved}
                  actions={actionsOf(product)}
                  onAlertChange={(enabled) =>
                    dispatch(setPriceAlert({ productId: product.id, enabled }))
                  }
                />
              )
            );
          })}
        </ul>
      )}
    </AccountLayout>
  );
}

export default Wishlist;
