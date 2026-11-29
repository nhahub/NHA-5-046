import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';

// A scrolling row of tabs below 1200px, a side list with a dark start bar on desktop.
const LINK =
  'flex min-h-12 items-center px-3.5 whitespace-nowrap text-ink hover:text-blue-hover aria-[current=page]:bg-surface-media aria-[current=page]:shadow-nav xl:border-b xl:border-line xl:px-3 xl:aria-[current=page]:border-s-3 xl:aria-[current=page]:border-s-ink xl:aria-[current=page]:shadow-none';

/** Side navigation of the account pages. links: [{ to, label, end? }] */
function AccountNav({ links, label }) {
  const { t } = useTranslation();

  return (
    <nav
      className="flex overflow-x-auto border-b border-line text-ui font-medium xl:flex-col xl:border-t xl:border-b-0 xl:border-t-ink"
      aria-label={label ?? t('accountNav')}
    >
      {links.map((link) => (
        <NavLink key={link.to} to={link.to} end={link.end} className={LINK}>
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default AccountNav;
