import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

/** Trail above the page title. items: [{ label, to }], the last one is the current page. */
function Breadcrumbs({ items }) {
  const { t } = useTranslation();

  return (
    <nav
      className="font-mono text-mono-label text-text-muted uppercase"
      aria-label={t('breadcrumbs')}
    >
      <ol className="m-0 flex list-none flex-wrap gap-1.5 p-0">
        {items.map((item, index) => (
          <li
            key={item.label}
            className={index > 0 ? "before:me-1.5 before:content-['/']" : undefined}
          >
            {index === items.length - 1 ? (
              <span aria-current="page" className="text-ink">
                {item.label}
              </span>
            ) : (
              <Link to={item.to} className="text-text-muted hover:text-blue-hover">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
