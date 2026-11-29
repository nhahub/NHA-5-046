import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';

import styles from './Products.module.css';
import CategoryNav from '../../components/products/CategoryNav';
import ProductListing from '../../components/products/ProductListing';
import Container from '../../components/ui/Container';
import { findCategory } from '../../constants/categories';

function Products() {
  const { t } = useTranslation('catalog');
  const [searchParams] = useSearchParams();
  const category = findCategory(searchParams.get('category'));

  return (
    <>
      <CategoryNav />
      <Container className={styles.page}>
        <ProductListing
          title={category ? t(`categories.${category.key}`) : t('products.title')}
          emptyTitle={t('products.emptyTitle')}
          emptyText={t('products.emptyText')}
        />
      </Container>
    </>
  );
}

export default Products;
