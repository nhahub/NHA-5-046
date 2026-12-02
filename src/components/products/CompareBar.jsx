import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import { MAX_COMPARE_ITEMS } from '../../constants/commerce';
import { PATHS } from '../../constants/routes';
import { clearCompare, removeFromCompare, selectCompareIds } from '../../redux/compareSlice';
import api from '../../utils/api';
import Button from '../ui/Button';
import Container from '../ui/Container';
import IconButton from '../ui/IconButton';

// The bar restyles Button and IconButton for the dark background; ! wins over their own colours.
const CLEAR =
  'border-surface/24! bg-transparent! text-surface! hover:bg-surface-subtle! hover:text-ink!';
const COMPARE =
  'border-gold! bg-gold! bg-none! font-semibold text-ink! hover:bg-blue-hover! hover:text-on-blue! disabled:border-transparent! disabled:bg-disabled! disabled:text-surface!';

/** Fixed bar at the bottom while laptops are picked for Compare: their names, Clear and Compare now. */
function CompareBar() {
  const { t } = useTranslation('catalog');
  const dispatch = useDispatch();
  const ids = useSelector(selectCompareIds);
  // A text key, so the names load again only when the picked ids change.
  const idsKey = ids.join(',');
  const [products, setProducts] = useState([]);
  const barRef = useRef(null);
  const isOpen = ids.length > 0;

  // Tell the toasts how tall the bar is (--compare-bar-height), so they appear above it.
  useEffect(() => {
    const bar = barRef.current;
    if (!bar || typeof ResizeObserver === 'undefined') return undefined;
    const root = document.documentElement;
    const observer = new ResizeObserver(() =>
      root.style.setProperty('--compare-bar-height', `${bar.offsetHeight}px`),
    );
    observer.observe(bar);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--compare-bar-height');
    };
  }, [isOpen]);

  useEffect(() => {
    // json-server returns every product for an empty id list, so nothing is loaded then.
    if (!idsKey) return undefined;
    let ignore = false;

    const getProducts = async () => {
      try {
        const response = await api.get('/products', { params: { id: idsKey.split(',') } });
        if (!ignore) setProducts(response.data);
      } catch {
        // Without the names the bar shows the ids.
      }
    };

    getProducts();
    return () => {
      ignore = true;
    };
  }, [idsKey]);

  if (!isOpen) return null;

  const productMap = new Map(products.map((item) => [item.id, item]));
  const selected = ids.map((id) => productMap.get(id) ?? { id, name: id });
  const canCompare = ids.length >= 2;

  return (
    <aside
      ref={barRef}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line-strong bg-ink py-3 text-surface"
      aria-label={t('compareBar.ariaLabel', { count: ids.length, max: MAX_COMPARE_ITEMS })}
    >
      <Container className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="me-1 font-mono text-mono-label leading-mono-label tracking-[0.04em] text-text-muted uppercase">
            {t('compareBar.label')} <strong className="font-bold text-gold">{ids.length}</strong> /{' '}
            {MAX_COMPARE_ITEMS}
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {selected.map((product) => (
              <div
                key={product.id}
                className="inline-flex max-w-55 items-center gap-1 rounded-md border border-surface/16 bg-surface/8 py-1 ps-3 pe-1"
              >
                <span className="truncate text-small leading-small font-medium text-surface">
                  <bdi>{product.name}</bdi>
                </span>
                <IconButton
                  icon="close"
                  size="sm"
                  className="text-surface!"
                  label={t('compareBar.removeItem', { name: product.name })}
                  onClick={() => dispatch(removeFromCompare(product.id))}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className={CLEAR}
            onClick={() => dispatch(clearCompare())}
          >
            {t('compareBar.clear')}
          </Button>

          {canCompare ? (
            <Button to={PATHS.COMPARE} size="sm" className={COMPARE}>
              {t('compareBar.compareNow')}
            </Button>
          ) : (
            <Button size="sm" className={COMPARE} disabled>
              {t('compareBar.compareNow')}
            </Button>
          )}
        </div>
      </Container>
    </aside>
  );
}

export default CompareBar;
