import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { CATEGORIES } from '../../constants/categories';
import { categoryPath, PATHS } from '../../constants/routes';
import Icon from '../ui/Icon';

// One bordered bar: [category] [query] [blue search button]; the bar shows the focus.
const BAR =
  'flex h-12 min-w-0 flex-1 items-stretch overflow-hidden rounded-md border border-line-strong bg-surface focus-within:border-ink focus-within:shadow-selected';
const BUTTON =
  'flex w-12 flex-none cursor-pointer items-center justify-center border-0 bg-blue text-on-blue hover:bg-blue-hover';

/**
 * The store search. It opens Search results (/search?q=, plus &category= when one is chosen);
 * an empty search opens the catalog. withCategory adds the category select (desktop header).
 */
function HeaderSearch({ id, withCategory = false, placeholder, onSearch }) {
  const { t } = useTranslation(['layout', 'catalog']);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [category, setCategory] = useState(searchParams.get('category') ?? '');

  const handleSubmit = (event) => {
    event.preventDefault();
    const q = query.trim();
    if (q) {
      const params = new URLSearchParams({ q });
      if (category) params.set('category', category);
      navigate(`${PATHS.SEARCH}?${params}`);
    } else {
      navigate(category ? categoryPath(category) : PATHS.PRODUCTS);
    }
    onSearch?.();
  };

  return (
    <form role="search" className={BAR} onSubmit={handleSubmit}>
      {withCategory && (
        <select
          className="hidden w-35 flex-none cursor-pointer border-0 border-e border-line-strong bg-surface-subtle px-3 text-ui text-ink xl:block"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label={t('search.category')}
        >
          <option value="">{t('catalog:categories.all')}</option>
          {CATEGORIES.map(({ key }) => (
            <option key={key} value={key}>
              {t(`catalog:categories.${key}`)}
            </option>
          ))}
        </select>
      )}
      <input
        id={id}
        type="search"
        className="min-w-0 flex-1 border-0 bg-transparent px-3.5 text-body text-text placeholder:text-text-muted focus:outline-none"
        placeholder={placeholder ?? t('search.placeholder')}
        aria-label={t('search.label')}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <button type="submit" className={BUTTON} aria-label={t('search.submit')}>
        <Icon name="search" size={18} strokeWidth={2} />
      </button>
    </form>
  );
}

export default HeaderSearch;
