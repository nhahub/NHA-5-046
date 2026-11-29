import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import styles from './ProductSpecsTabs.module.css';
import api from '../../utils/api';
import { formatProductSpecs } from '../../utils/formatSpecs';
import EmptyState from '../ui/EmptyState';
import ErrorState from '../ui/ErrorState';
import Rating from '../ui/Rating';
import Skeleton from '../ui/Skeleton';
import Tabs from '../ui/Tabs';

function SpecsPanel({ specs }) {
  const { t } = useTranslation('catalog');

  return (
    <dl className={styles.specsGrid}>
      {formatProductSpecs(specs, t).map(({ key, label, value }) => (
        <div key={key} className={styles.specRow}>
          <dt className={styles.specLabel}>{label}</dt>
          <dd className={styles.specValue}>
            <bdi>{value}</bdi>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function BoxPanel({ items }) {
  return (
    <ul className={styles.boxList}>
      {items.map((item) => (
        <li key={item}>
          <bdi>{item}</bdi>
        </li>
      ))}
    </ul>
  );
}

function ReviewsPanel({ productId }) {
  const { t } = useTranslation('catalog');
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;

    const getReviews = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await api.get('/reviews', {
          params: { productId, _sort: 'date', _order: 'desc' },
        });
        if (!ignore) setReviews(response.data);
      } catch {
        if (!ignore) setError(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    getReviews();
    return () => {
      ignore = true;
    };
  }, [productId, reload]);

  if (loading) return <Skeleton height={140} />;
  if (error) return <ErrorState onRetry={() => setReload((count) => count + 1)} />;
  if (reviews.length === 0) {
    return (
      <EmptyState
        title={t('productDetails.reviewsEmptyTitle')}
        text={t('productDetails.reviewsEmptyText')}
      />
    );
  }

  return (
    <ul className={styles.reviewsList}>
      {reviews.map((review) => (
        <li key={review.id} className={styles.reviewItem}>
          <div className={styles.reviewHead}>
            <div>
              <h3 className={styles.reviewTitle}>{review.title}</h3>
              <p className={styles.reviewAuthor}>
                {review.userName} · {review.city}
              </p>
            </div>
            <Rating value={review.rating} />
          </div>
          <p>{review.body}</p>
        </li>
      ))}
    </ul>
  );
}

/** Specifications, In the box and Reviews of a laptop. The reviews load when their tab opens. */
function ProductSpecsTabs({ product }) {
  const { t } = useTranslation('catalog');
  const [tab, setTab] = useState('specs');

  return (
    <section className={styles.section}>
      <Tabs
        label={t('productDetails.tabs.label')}
        items={[
          { id: 'specs', label: t('productDetails.tabs.specs') },
          { id: 'inTheBox', label: t('productDetails.tabs.inTheBox') },
          {
            id: 'reviews',
            label: t('productDetails.tabs.reviews', { total: product.reviewsCount }),
          },
        ]}
        value={tab}
        onChange={setTab}
      >
        <div className={styles.panel}>
          {tab === 'specs' && <SpecsPanel specs={product.specs} />}
          {tab === 'inTheBox' && <BoxPanel items={product.inTheBox} />}
          {tab === 'reviews' && <ReviewsPanel productId={product.id} />}
        </div>
      </Tabs>
    </section>
  );
}

export default ProductSpecsTabs;
