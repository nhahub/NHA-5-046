import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import { useGetProductsByIdsQuery } from '@features/catalog';
import { selectCompareIds, clearCompare, removeFromCompare } from '@features/compare';
import {
  Breadcrumbs,
  Button,
  Container,
  DataState,
  EmptyState,
  Skeleton,
} from '@shared/components/ui';
import { PATHS } from '@shared/constants';

import styles from './Compare.module.css';

function Compare() {
  const { t } = useTranslation('compare');
  const dispatch = useDispatch();
  const compareIds = useSelector(selectCompareIds);
  const { data: products = [], isLoading } = useGetProductsByIdsQuery(compareIds, {
    skip: compareIds.length === 0,
  });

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

      <DataState
        result={{ data: products, isLoading, isError: false }}
        loading={<CompareSkeleton />}
        isEmpty={false}
      >
        {() => (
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
      </DataState>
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
