import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import styles from './Wishlist.module.css';
import WishlistCard from './WishlistCard';
import { useGetProductsByIdsQuery } from '../../api/catalogApi';
import AccountLayout from '../../components/account/AccountLayout';
import Button from '../../components/ui/Button';
import DataState from '../../components/ui/DataState';
import EmptyState from '../../components/ui/EmptyState';
import Skeleton from '../../components/ui/Skeleton';
import { PATHS } from '../../constants/routes';
import { useProductCardActions } from '../../hooks/useProductCardActions';
import { selectWishlistItems, setPriceAlert } from '../../redux/wishlistSlice';

function Wishlist() {
  const { t } = useTranslation('wishlist');
  const dispatch = useDispatch();
  const items = useSelector(selectWishlistItems);
  const actionsOf = useProductCardActions();
  const ids = items.map((item) => item.productId);
  const result = useGetProductsByIdsQuery(ids, { skip: ids.length === 0 });

  return (
    <AccountLayout title={t('title')} meta={t('count', { count: items.length })}>
      {items.length === 0 ? (
        <EmptyState
          title={t('empty.title')}
          text={t('empty.text')}
          action={<Button to={PATHS.PRODUCTS}>{t('empty.action')}</Button>}
        />
      ) : (
        <DataState
          result={result}
          loading={
            <div className={styles.grid} aria-busy="true">
              {ids.map((id) => (
                <Skeleton key={id} height={440} />
              ))}
            </div>
          }
        >
          {(products) => (
            <ul className={styles.grid}>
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
        </DataState>
      )}
    </AccountLayout>
  );
}

export default Wishlist;
