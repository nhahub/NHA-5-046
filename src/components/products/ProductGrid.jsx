import { useTranslation } from 'react-i18next';

import { PAGE_SIZE } from '../../utils/catalogParams';
import Button from '../ui/Button';
import Skeleton from '../ui/Skeleton';

// One column on phones, two from the tablet width, three on desktop.
const GRID = 'grid grid-cols-[1fr] gap-5 md:grid-cols-2 xl:grid-cols-3';

// A thin dark bar on a grey track, in every browser.
const PROGRESS =
  'h-1 w-60 appearance-none overflow-hidden border-0 bg-line [&::-moz-progress-bar]:bg-ink [&::-webkit-progress-bar]:bg-line [&::-webkit-progress-value]:bg-ink';

/** The product cards with "showing 9 of 40" and load more under them. */
export function ProductGrid({ children, shown, total, onLoadMore, isLoadingMore = false }) {
  const { t } = useTranslation('catalog');

  return (
    <div className="flex flex-col gap-10">
      <div className={GRID}>{children}</div>

      <div className="flex flex-col items-center gap-3">
        <p className="font-mono text-mono-label leading-mono-label font-normal text-text-muted uppercase">
          {t('products.showingCount', { shown, total })}
        </p>
        <progress
          className={PROGRESS}
          max={total}
          value={shown}
          aria-label={t('products.showingCount', { shown, total })}
        />
        {shown < total && (
          <Button variant="outline" size="lg" onClick={onLoadMore} loading={isLoadingMore}>
            {t('products.loadMore')}
          </Button>
        )}
      </div>
    </div>
  );
}

export function GridSkeleton({ count = PAGE_SIZE }) {
  return (
    <div className={GRID} aria-busy="true">
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} height={420} />
      ))}
    </div>
  );
}
