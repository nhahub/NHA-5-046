import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import Container from '../../../../components/ui/Container';
import Title from '../../../../components/ui/Title';
import { CATEGORIES } from '../../../../constants/categories';
import { categoryPath, PATHS } from '../../../../constants/routes';

function SectionOne() {
  const { t } = useTranslation('home');
  const CATEGORY_DETAILS = {
    gaming: {
      image: '/images/products/asus-tuf-f16-1.jpg',
    },
    business: {
      image: '/images/products/asus-vivobook-15-1.jpg',
    },
    ultrabooks: {
      image: '/images/products/asus-zenbook-14-1.jpg',
    },
    'two-in-one': {
      image: '/images/products/dell-inspiron-14-7440-2in1-1.jpg',
    },
    'under-30000': {
      image: '/images/products/lenovo-ideapad-slim-3-15irh10-83k101eued-1.jpg',
    },
  };
  const homeCategories = CATEGORIES.filter(({ key }) => key !== 'deals');
  return (
    <Container as="section">
      <div className="flex justify-between items-center mt-22 mb-5">
        <div>
          <Title as="h2" title={t('shopByUse.title')} style="text-[30px] " />
        </div>
        <div className="flex justify-center items-center gap-2">
          <Link to={PATHS.PRODUCTS} className="flex justify-center items-center gap-1">
            <span className="text-blue hover:text-blue-hover">{t('shopByUse.all')}</span>
            <ArrowRight className=" size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 border-t border-t-(--color-line-strong) border-b border-b-(--color-line-soft) ">
        {homeCategories.map(({ key }) => {
          const details = CATEGORY_DETAILS[key];
          const name = t(`catalog:categories.${key}`);
          const lastItem = homeCategories[homeCategories.length - 1];
          const lastItemClass =
            key === lastItem.key ? 'border-r border-transparent' : 'border-r border-line';
          return (
            <Link
              key={key}
              to={categoryPath(key)}
              className={`flex flex-col justify-between ${lastItemClass} bg-surface p-6 mx-3`}
            >
              {details?.image && (
                <div>
                  <img
                    alt=""
                    src={details.image}
                    className="h-40 w-full object-contain hover:scale-105 transform transition duration-300 ease-in-out"
                  />
                </div>
              )}
              <div className="flex flex-col justify-between my-4">
                <h3 className="text-ui font-semibold text-(--color-ink) pb-1">{name}</h3>
                <p className="text-text-muted text-[13px]">{t(`shopByUse.descriptions.${key}`)}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </Container>
  );
}

export default SectionOne;
