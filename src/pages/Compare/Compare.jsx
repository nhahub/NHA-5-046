import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import styles from './Compare.module.css';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import EmptyState from '../../components/ui/EmptyState';
import ErrorState from '../../components/ui/ErrorState';
import Skeleton from '../../components/ui/Skeleton';
import { PATHS } from '../../constants/routes';
import { selectCompareIds, clearCompare, removeFromCompare } from '../../redux/compareSlice';
import api from '../../utils/api';

function Compare() {
  const { t } = useTranslation('compare');
  const dispatch = useDispatch();
  const compareIds = useSelector(selectCompareIds);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    // json-server returns every product for an empty id list, so nothing is loaded then.
    if (compareIds.length === 0) return undefined;
    let ignore = false;

    const getProducts = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await api.get('/products', { params: { id: compareIds } });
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
  }, [compareIds, reload]);

  if (compareIds.length === 0) {
    return (
      <Container className={styles.page}>
        <Breadcrumbs
          items={[
            { label: t('breadcrumb.home'), to: PATHS.HOME },
            { label: t('breadcrumb.compare') },
          ]}
        />
        <EmptyState
          title={t('empty.title')}
          text={t('empty.description')}
          action={<Button to={PATHS.PRODUCTS}>{t('empty.button')}</Button>}
        />
      </Container>
    );
  }

  const specs = [
    { key: 'cpu', label: t('specs.cpu') },
    { key: 'ram', label: t('specs.ram') },
    { key: 'storage', label: t('specs.storage') },
    { key: 'gpu', label: t('specs.gpu') },
    { key: 'screen', label: t('specs.screen') },
    { key: 'weight', label: t('specs.weight') },
    { key: 'battery', label: t('specs.battery') },
    { key: 'os', label: t('specs.os') },
  ];

  return (
    <Container className={styles.page}>
      <Breadcrumbs
        items={[
          { label: t('breadcrumb.home'), to: PATHS.HOME },
          { label: t('breadcrumb.compare') },
        ]}
      />

      <header className={styles.header}>
        <h1>{t('title')}</h1>
        <Button variant="danger" onClick={() => dispatch(clearCompare())}>
          {t('actions.clear')}
        </Button>
      </header>

      {loading ? (
        <CompareSkeleton />
      ) : error ? (
        <ErrorState onRetry={() => setReload((count) => count + 1)} />
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.specHeader}>Specification</th>
                {products.map((product) => (
                  <th key={product.id} className={styles.productHeader}>
                    <Link to={`/products/${product.id}`} className={styles.productLink}>
                      <img
                        src={product.images?.[0]}
                        alt={product.name}
                        className={styles.productImage}
                      />
                      <span>{product.name}</span>
                    </Link>
                    <span className={styles.productBrand}>{product.brand}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => dispatch(removeFromCompare(product.id))}
                      aria-label={`${t('actions.remove')} ${product.name}`}
                    >
                      {t('actions.remove')}
                    </Button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={styles.specLabel}>
                  <strong>Price</strong>
                </td>
                {products.map((product) => (
                  <td key={product.id} className={styles.priceCell}>
                    {product.price.toLocaleString()} EGP
                  </td>
                ))}
              </tr>
              {specs.map((spec) => (
                <tr key={spec.key}>
                  <td className={styles.specLabel}>{spec.label}</td>
                  {products.map((product) => (
                    <td key={product.id}>{product.specs?.[spec.key] ?? '-'}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Container>
  );
}

function CompareSkeleton() {
  return (
    <div className={styles.skeleton}>
      <Skeleton height={40} />
      <div style={{ marginTop: 20 }}>
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} height={400} />
        ))}
      </div>
    </div>
  );
}

export default Compare;
