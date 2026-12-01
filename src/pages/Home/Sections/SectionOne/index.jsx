import { Link } from 'react-router-dom';

import gaming from '../../../../../public/images/products/asus-tuf-f16-1.jpg';
import business from '../../../../../public/images/products/asus-vivobook-15-1.jpg';
import ultrabook from '../../../../../public/images/products/asus-zenbook-14-1.jpg';
import twoInOne from '../../../../../public/images/products/dell-inspiron-14-7440-2in1-1.jpg';
import under30k from '../../../../../public/images/products/lenovo-ideapad-slim-3-15irh10-83k101eued-1.jpg';
import Arrow from '../../../../assets/Arrow.svg';
import Title from '../../../../components/ui/Title';
import { CATEGORIES } from '../../../../constants/categories';
import { categoryPath, PATHS } from '../../../../constants/routes';

function SectionOne() {
  const CATEGORY_DETAILS = {
    gaming: {
      image: gaming,
      description: 'RTX graphics, 144 Hz and up',
    },
    business: {
      image: business,
      description: 'Durable builds, vPro options',
    },
    ultrabooks: {
      image: ultrabook,
      description: 'Under 1.4 kg, all-day battery',
    },
    'two-in-one': {
      image: twoInOne,
      description: 'Touch, pen and tablet mode',
    },
    'under-30000': {
      image: under30k,
      description: 'Solid picks for study',
    },
  };
  const homeCategories = CATEGORIES.filter(({ key }) => key !== 'deals');
  return (
    <section className="mx-[80px]">
      <div className="flex justify-between items-center">
        <div>
          <Title title="Shop By Use" style="text-[30px] mt-[92px] mb-[19px]" />
        </div>
        <div className="flex justify-center items-center gap-2">
          <Link to={PATHS.PRODUCTS}>All Categories</Link>
          <img alt="" src={Arrow} />
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 border-t border-t-(--color-line-strong) border-b border-b-(--color-line-soft) ">
        {homeCategories.map(({ key }) => {
          const details = CATEGORY_DETAILS[key];
          return (
            <Link
              key={key}
              to={categoryPath(key)}
              className="flex flex-col justify-between border border-line bg-surface p-4"
            >
              {details?.image && (
                <div>
                  <img alt={key} src={details.image} className="h-32 w-full object-contain" />
                </div>
              )}
              <div className="flex flex-col justify-between my-4">
                <h3 className="text-sm font-semibold text-(--color-ink) pb-1">{key}</h3>
                <p className="text-text-muted text-[13px]">{details.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default SectionOne;
