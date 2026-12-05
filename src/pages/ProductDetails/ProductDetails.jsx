import { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

import ProductInfo from './ProductInfo';
import CompareBar from '../../components/products/CompareBar';
import ProductGallery from '../../components/products/ProductGallery';
import ProductReviews from '../../components/products/ProductReviews';
import ProductSpecsTabs from '../../components/products/ProductSpecsTabs';
import SimilarLaptops from '../../components/products/SimilarLaptops';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import EmptyState from '../../components/ui/EmptyState';
import ErrorState from '../../components/ui/ErrorState';
import Skeleton from '../../components/ui/Skeleton';
import { PATHS } from '../../constants/routes';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import api from '../../utils/api';

function ProductDetailsSkeleton() {
  return (
    <div
      className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-10"
      aria-busy="true"
    >
      <Skeleton height={420} />
      <div className="flex flex-col gap-4">
        <Skeleton height={36} />
        <Skeleton height={48} />
        <Skeleton height={220} />
      </div>
    </div>
  );
}

function ProductDetails() {
  const { id } = useParams();
  const { t } = useTranslation('catalog');
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);

  // The browser tab shows the laptop's name once it has loaded.
  useDocumentTitle(
    product
      ? t('layout:titles.product', { name: product.name })
      : t('layout:titles.productLoading'),
  );

  useEffect(() => {
    let ignore = false;

    const getProduct = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await api.get(`/products/${id}`);
        if (!ignore) setProduct(response.data);
      } catch (err) {
        if (ignore) return;
        // 404: nothing has this id, so the page says "not found" instead of showing an error.
        if (err.response?.status === 404) setProduct(null);
        else setError(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    getProduct();
    return () => {
      ignore = true;
    };
  }, [id, reload]);

  const notFound = (
    <EmptyState
      title={t('productDetails.notFoundTitle')}
      text={t('productDetails.notFoundText')}
      action={
        <Button to={PATHS.PRODUCTS} variant="outline">
          {t('productDetails.backToProducts')}
        </Button>
      }
    />
  );

  if (loading) {
    return (
      <Container className="pt-6 pb-16">
        <ProductDetailsSkeleton />
      </Container>
    );
  }
  if (error) {
    return (
      <Container className="pt-6 pb-16">
        <ErrorState onRetry={() => setReload((count) => count + 1)} />
      </Container>
    );
  }
  if (!product) return <Container className="pt-6 pb-16">{notFound}</Container>;

  return (
    <Container className="pt-6 pb-16">
      {/* A new key for each laptop resets the chosen photo, options and tab. */}
      <Fragment key={product.id}>
        <div className="mb-6">
          <Breadcrumbs
            items={[
              { label: t('productDetails.breadcrumbHome'), to: PATHS.HOME },
              { label: t('products.title'), to: PATHS.PRODUCTS },
              { label: product.name },
            ]}
          />
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-10">
          <ProductGallery images={product.images} name={product.name} />
          <ProductInfo product={product} />
        </div>
        <ProductSpecsTabs product={product} />
        <ProductReviews key={product.id} productId={product.id} />
        <SimilarLaptops currentProduct={product} />
        <CompareBar />
      </Fragment>
    </Container>
  );
}

export default ProductDetails;
