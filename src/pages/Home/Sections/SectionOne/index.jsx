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
      <div className="grid grid-cols-1 md:grid-col-2 lg:grid-cols-4 xl:grid-cols-5 border-t border-t-(--color-line-strong) border-b border-b-(--color-line-soft) ">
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
                  <img alt={key} src={details.image} className="h-28 w-full object-contain" />
                </div>
              )}
              <div>
                <h3 className="text-sm font-semibold text-(--color-ink) pb-1">{key}</h3>
                <p>{details.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
      {/* <div className="grid grid-cols-1 md:grid-col-2 lg:grid-cols-4 xl:grid-cols-5 border-t border-t-(--color-line-strong) border-b border-b-(--color-line-soft) ">
        <div className="flex gap-3 ">
          <div className="pb-[10px] pt-[50px] mb-[10px]">
            <img alt="Gaming Laptops" src={gaming} className="w-[155px] h-[155px]" />
            <div className="mt-4">
              <h2 className="text-sm font-semibold text-(--color-ink) pb-1">Gaming</h2>
              <p>RTX graphics, 144 Hz and up</p>
            </div>
          </div>

          <div className="h-70 w-px bg-(--color-line-soft) mx-5"></div>
        </div>
        <div className="flex gap-3 ">
          <div className="pb-[10px] pt-[50px] mb-[10px]">
            <img alt="Business Laptops" src={business} className="w-[155px] h-[155px]" />
            <div className="mt-4">
              <h2 className="text-sm font-semibold text-(--color-ink) pb-1">Business</h2>
              <p>Durable builds, vPro options</p>
            </div>
          </div>
          <div className="h-70 w-px bg-(--color-line-soft) mx-5"></div>
        </div>
        <div className="flex gap-3 ">
          <div className="pb-[10px] pt-[50px] mb-[10px]">
            <img alt="Ultrabooks Laptops" src={ultrabook} className="w-[155px] h-[155px]" />
            <div className="mt-4">
              <h2 className="text-sm font-semibold text-(--color-ink)  pb-1">Ultrabooks</h2>
              <p>Under 1.4 kg, all-day battery</p>
            </div>
          </div>
          <div className="h-70 w-px bg-(--color-line-soft) mx-5"></div>
        </div>
        <div className="flex gap-3 ">
          <div className="pb-[10px] pt-[50px] mb-[10px]">
            <img alt="2-in-1 Laptops" src={twoInOne} className="w-[155px] h-[155px]" />
            <div className="mt-4">
              <h2 className="text-sm font-semibold text-(--color-ink)  pb-1">2-in-1</h2>
              <p>Touch, pen and tablet mode</p>
            </div>
          </div>
          <div className="h-70 w-px bg-(--color-line-soft) mx-5"></div>
        </div>
        <div className="flex gap-3 ">
          <div className="pb-[10px] pt-[50px] mb-[10px]">
            <img alt="Under 30,000 EGP" src={under30000} className="w-[155px] h-[155px]" />
            <div className="mt-4">
              <h2 className="text-sm font-semibold text-(--color-ink)  pb-1">Under 30,000 EGP</h2>
              <p>Solid picks for study</p>
            </div>
          </div>
        </div>
      </div> */}
    </section>
  );
}

export default SectionOne;
