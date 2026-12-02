import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import api from '../../utils/api';
import { sortReviews, summarizeReviews } from '../../utils/reviewsSummary';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import EmptyState from '../ui/EmptyState';
import ErrorState from '../ui/ErrorState';
import Rating from '../ui/Rating';
import Select from '../ui/Select';
import Skeleton from '../ui/Skeleton';

const INITIAL_VISIBLE = 3;
const REVIEW_SORT_KEYS = ['newest', 'rating', 'helpful'];

const H2 = 'mb-6 text-h2 leading-h2 font-semibold tracking-h2 text-ink';

/** Customer reviews of a laptop: the rating summary, then the reviews with sort and "Helpful". */
export function ProductReviews({ productId }) {
  const { t } = useTranslation('catalog');
  const [sortBy, setSortBy] = useState('newest');
  const [helpfulIds, setHelpfulIds] = useState(() => new Set());
  const [showAll, setShowAll] = useState(false);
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

  const sortOptions = REVIEW_SORT_KEYS.map((key) => ({
    value: key,
    label: t(`reviews.sort.${key}`),
  }));

  // A visitor can mark each review helpful once.
  const handleHelpful = (reviewId) => {
    setHelpfulIds((prev) => {
      if (prev.has(reviewId)) return prev;
      const next = new Set(prev);
      next.add(reviewId);
      return next;
    });
  };

  const renderReviews = () => {
    const summary = summarizeReviews(reviews);
    const sorted = sortReviews(reviews, sortBy, helpfulIds);
    const visibleReviews = showAll ? sorted : sorted.slice(0, INITIAL_VISIBLE);

    return (
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 md:grid-cols-[280px_minmax(0,1fr)] md:gap-10">
        <aside className="flex flex-col gap-4">
          <div className="flex items-baseline gap-2">
            <span className="text-title-help leading-title-help font-semibold text-ink">
              {summary.average.toFixed(1)}
            </span>
            <span className="font-mono text-mono-label text-text-muted uppercase">
              {t('reviews.outOfFive', { count: summary.total })}
            </span>
          </div>

          <Rating value={summary.average} hideValue size={18} />

          <ul className="flex flex-col gap-2">
            {summary.distribution.map(({ stars, count, percent }) => (
              <li
                key={stars}
                className="grid grid-cols-[28px_minmax(0,1fr)_28px] items-center gap-2 font-mono text-mono-xs text-text-muted"
              >
                <span>{t('reviews.starLabel', { stars })}</span>
                <div className="h-1.5 overflow-hidden rounded-full bg-line-soft" aria-hidden="true">
                  <div className="h-full rounded-full bg-gold" style={{ width: `${percent}%` }} />
                </div>
                <span className="text-end">{count}</span>
              </li>
            ))}
          </ul>

          <p className="text-small leading-small text-text-muted">
            {t('reviews.recommendNote', { percent: summary.recommendPercent })}
          </p>
        </aside>

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-mono-label text-text-muted uppercase">
              {t('products.showingCount', {
                shown: visibleReviews.length,
                total: summary.total,
              })}
            </p>

            <Select
              aria-label={t('reviews.sort.label')}
              options={sortOptions}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            />
          </div>

          <ul className="flex flex-col gap-4">
            {visibleReviews.map((review) => {
              const voted = helpfulIds.has(review.id);
              const helpfulCount = (review.helpful ?? 0) + (voted ? 1 : 0);

              return (
                <li
                  key={review.id}
                  className="flex flex-col gap-3 rounded-md border border-line bg-surface p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Rating value={review.rating} hideValue size={14} />
                      <h3 className="text-card-title leading-card-title font-semibold text-ink">
                        {review.title}
                      </h3>
                    </div>
                    <time className="font-mono text-mono-xs text-text-muted" dateTime={review.date}>
                      {review.date}
                    </time>
                  </div>

                  <p className="text-body leading-body text-text-body">{review.body}</p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-small font-medium text-ink">
                        {review.userName} · {review.city}
                      </span>
                      {review.verified && <Badge tone="success">{t('reviews.verified')}</Badge>}
                      {review.config && (
                        <span className="font-mono text-mono-xs text-text-muted">
                          <bdi>{review.config}</bdi>
                        </span>
                      )}
                    </div>

                    <Button
                      variant="secondary"
                      size="sm"
                      aria-pressed={voted}
                      onClick={() => handleHelpful(review.id)}
                    >
                      {t('reviews.helpful', { count: helpfulCount })}
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>

          {!showAll && summary.total > INITIAL_VISIBLE && (
            <Button variant="secondary" onClick={() => setShowAll(true)}>
              {t('reviews.showAll', { count: summary.total })}
            </Button>
          )}
        </div>
      </div>
    );
  };

  return (
    <section id="customer-reviews" className="mt-14 border-t border-line pt-10">
      <h2 className={H2}>{t('reviews.title')}</h2>

      {loading ? (
        <Skeleton height={240} />
      ) : error ? (
        <ErrorState onRetry={() => setReload((count) => count + 1)} />
      ) : reviews.length === 0 ? (
        <EmptyState
          title={t('productDetails.reviewsEmptyTitle')}
          text={t('productDetails.reviewsEmptyText')}
        />
      ) : (
        renderReviews()
      )}
    </section>
  );
}

export default ProductReviews;
