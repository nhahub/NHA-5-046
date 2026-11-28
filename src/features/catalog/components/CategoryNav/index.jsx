import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useSearchParams } from 'react-router-dom';

import { categoryPath, PATHS } from '@shared/constants';

import { CATEGORIES } from '../../model/categories';

function CategoryNav() {
  const { t } = useTranslation('catalog');
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  // const [isOpen, setIsOpen] = useState(null);
  // const [isMenu, setIsMenu] = useState(null);
  // const [clicked, setClicked] = useState(null);
  const [active, setActive] = useState(null);

  const activeCategory = (key) => {
    setActive(key);
  };

  // const handelMenu = () => {
  //   setIsMenu(true);
  // };

  const current = pathname === PATHS.PRODUCTS ? (searchParams.get('category') ?? 'all') : null;

  const links = [
    { key: 'all', to: PATHS.PRODUCTS },
    ...CATEGORIES.map(({ key }) => ({ key, to: categoryPath(key) })),
  ];

  // const handleClose = () => setIsOpen(false);

  return (
    <nav
      className="border border-(--color-line) h-12.25 w-full "
      aria-label={t('categories.label')}
    >
      <div className="hidden min-[834px]:flex md:justify-between md:gap-2 lg:gap-20 whitespace-nowrap md:items-center md:mx-7 lg:mx-20 text-[14px] lg:text-[16px]">
        <div className="flex items-center gap-10  mt-2.5">
          {links.map(({ key, to }) => (
            <Link
              key={key}
              to={to}
              onClick={() => activeCategory(key)}
              className={`${key === 'deals' ? 'text-(--color-red) font-medium hover:text-red-400 ' : 'text-(--color-link) hover:text-(--color-blue-hover) font-medium '}${key === active ? 'border-b-3 border-(--color-ink) pb-2.5' : 'border-transparent pb-2.5'}`}
              aria-current={key === current ? 'page' : undefined}
            >
              {t(`categories.${key}`)}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2 mt-2.5 pb-2.5">
          <span className="w-2 h-2 bg-amber-400"></span>
          <Link
            to={PATHS.FINDER}
            // onClick={handleClose}
            className="text-(--color-link) hover:text-(--color-blue-hover) font-medium"
          >
            {t('categories.finder')}
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default CategoryNav;
