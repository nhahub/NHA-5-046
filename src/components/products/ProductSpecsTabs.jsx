import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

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
    <dl className="grid grid-cols-[minmax(0,1fr)] gap-x-10 md:grid-cols-2">
      {formatProductSpecs(specs, t).map(({ key, label, value }) => (
        <div
          key={key}
          className="grid grid-cols-[140px_minmax(0,1fr)] gap-4 border-b border-line-soft py-3 text-small"
        >
          <dt className="font-mono text-mono-label text-text-muted uppercase">{label}</dt>
          <dd className="font-medium">
            <bdi>{value}</bdi>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function BoxPanel({ items }) {
  return (
    <ul className="m-0 flex flex-col gap-3 ps-5 text-text-body">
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
    <ul className="m-0 flex list-none flex-col gap-4 p-0">
      {reviews.map((review) => (
        <li key={review.id} className="rounded-md border border-line p-4 text-text-body">
          <div className="mb-2 flex items-start justify-between gap-4">
            <div>
              <h3 className="text-card-title leading-card-title text-ink">{review.title}</h3>
              <p className="text-small text-text-muted">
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
    <section className="mt-12">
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
        <div className="pt-6">
          {tab === 'specs' && <SpecsPanel specs={product.specs} />}
          {tab === 'inTheBox' && <BoxPanel items={product.inTheBox} />}
          {tab === 'reviews' && <ReviewsPanel productId={product.id} />}
        </div>
      </Tabs>
    </section>
  );
}

export default ProductSpecsTabs;
