import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { PATHS } from '../../constants/routes';
import Icon from '../ui/Icon';

// One bordered bar: [query] [blue search button]; the bar shows the focus.
// No category select (Salem's call, 6 Dec): the categories are in the row under the header.
const BAR =
  'flex h-12 min-w-0 flex-1 items-stretch overflow-hidden rounded-md border border-line-strong bg-surface focus-within:border-ink focus-within:shadow-selected';
const BUTTON =
  'flex w-12 flex-none cursor-pointer items-center justify-center border-0 bg-blue text-on-blue hover:bg-blue-hover';

/** The store search. It opens Search results (/search?q=); an empty search opens the catalog. */
function HeaderSearch({ id, placeholder, onSearch }) {
  const { t } = useTranslation('layout');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');

  const handleSubmit = (event) => {
    event.preventDefault();
    const q = query.trim();
    navigate(q ? `${PATHS.SEARCH}?${new URLSearchParams({ q })}` : PATHS.PRODUCTS);
    onSearch?.();
  };

  return (
    <form role="search" className={BAR} onSubmit={handleSubmit}>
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
