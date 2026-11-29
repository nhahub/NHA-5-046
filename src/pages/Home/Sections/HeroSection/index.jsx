// import { Link } from 'react-router-dom';
import Arrow from '@shared/assets/brand/Arrow.svg';
import heroLaptop from '@shared/assets/brand/heroLaptop.png';
import { Title, Buttons } from '@shared/components/ui';

function Hero() {
  return (
    <section>
      <div className="flex items-center gap-6 mx-20 my-[57px]">
        <div className="flex-1 min-w-0">
          <div>
            <p className="text-(--color-text-muted) text-[12px] whitespace-pre">{`WORK TECH  /  LAPTOPS`}</p>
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
            <Buttons btnTitle="Browse Laptops" btnStyle=" text-[16px] w-50 h-15" icon={Arrow} />
            <div>
              <button className=" text-[16px]  flex items-center justify-center gap-2 font-semibold rounded-lg w-50 h-15  cursor-pointer border border-(--color-ink) whitespace-nowrap hover:bg-(--color-ink) hover:text-(--color-surface) transition duration-500 ease-in-out">
                <div className="w-2 h-2 bg-amber-400"></div>
                Open Laptop Finder
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 border-t border-(--color-line) ">
            <div className="flex gap-2">
              <div className="flex flex-col pt-4">
                <h2 className="text-( --color-ink) font-semibold text-[26px]">36</h2>
                <p className="text-(--color-text-muted) font-sans text-[13px]">
                  months, longest installment plan
                </p>
              </div>
              <span className="h-20 w-px bg-(--color-line)"></span>
            </div>
            <div className="flex flex-col  pt-4">
              <h2 className="text-( --color-ink) font-semibold text-[26px]">3</h2>
              <p className="text-(--color-text-muted) font-sans text-[13px]">
                laptops per comparison
              </p>
            </div>
            <div className="flex">
              <span className="h-20 w-px bg-(--color-line) mr-5"></span>

              <div className="flex flex-col  pt-4">
                <h2 className="text-( --color-ink) font-semibold text-[26px]">1,000</h2>
                <p className="text-(--color-text-muted) font-sans text-[13px]">
                  EGP free-delivery threshold
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center flex-1 min-w-0 w-[635px] h-[528px] bg-[#f3f5f851] border-t-16 border-l-16 border-r border-b rounded border-[#e8ecf27c]">
          <img src={heroLaptop} alt="ASUS Laptop" className="" />
        </div>
      </div>
      <div className="h-px w-full bg-(--color-line) mt-[57px]"></div>
    </section>
  );
}

export default Hero;
