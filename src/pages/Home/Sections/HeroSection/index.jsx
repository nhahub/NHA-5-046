import { Link } from 'react-router-dom';

import heroLaptop from '../../../../../public/images/products/heroLaptop.png';
import Arrow from '../../../../assets/Arrow.svg';
import Buttons from '../../../../components/ui/Buttons';
import Title from '../../../../components/ui/Title';
import { PATHS } from '../../../../constants/routes';

function Hero() {
  return (
    <section>
      <div className="flex flex-col lg:flex-row-reverse items-center gap-6 mx-20  my-14.25">
        <div className="flex justify-center items-center flex-1 min-w-0 w-[635px] h-[528px] bg-[#f3f5f851] border-t-16 border-l-16 border-r border-b rounded border-[#e8ecf27c]">
          <img src={heroLaptop} alt="ASUS Laptop" className="" />
        </div>
        <div className="flex-1 min-w-0">
          <div>
            <h1 className="text-on-ink-muted text-[12px] font-arabic whitespace-pre">{`WORK TECH  /  LAPTOPS`}</h1>
          </div>
          <div>
            <Title
              title="Laptops, specified properly."
              style="text-[60px] leading-[1.08] my-[23px]"
            />
            <p className="text-(--color-text-muted) text-[17px]">
              Every listing shows the full spec sheet, a value score and the real monthly
              installment. Compare up to three side by side, or let the Finder narrow it down for
              you.
            </p>
          </div>
          <div className="my-[24px] flex items-center gap-3">
            <Link to={PATHS.PRODUCTS}>
              <Buttons btnTitle="Browse Laptops" btnStyle=" text-[16px] w-50 h-15" icon={Arrow} />
            </Link>
            <div>
              <Link to={PATHS.FINDER}>
                <button className=" text-[16px]  flex items-center justify-center gap-2 font-semibold rounded-lg w-50 h-15  cursor-pointer border border-(--color-ink) whitespace-nowrap hover:bg-(--color-ink) hover:text-(--color-surface) transition duration-500 ease-in-out">
                  <div className="w-2 h-2 bg-(--color-gold)"></div>
                  Open Laptop Finder
                </button>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 border-t border-(--color-line) mt-8 ">
            <div className="flex gap-2">
              <div className="flex flex-col ">
                <h2 className="text-(--color-ink) font-semibold text-[26px] pt-6">36</h2>
                <p className="text-(--color-text-muted) font-sans text-[13px]">
                  months, longest installment plan
                </p>
              </div>
            </div>
            <div className="flex justify-center items-center border-x border-line">
              <div className="flex flex-col ">
                <h2 className="text-(--color-ink) font-semibold text-[26px] pt-6">3</h2>
                <p className="text-(--color-text-muted) font-sans text-[13px]">
                  laptops per comparison
                </p>
              </div>
            </div>

            <div className="flex">
              <div className="flex flex-col  px-3">
                <h2 className="text-(--color-ink) font-semibold text-[26px] pt-6">1,000</h2>
                <p className="text-(--color-text-muted) font-sans text-[13px]">
                  EGP free-delivery threshold
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-px w-full bg-(--color-line) "></div>
    </section>
  );
}

export default Hero;
