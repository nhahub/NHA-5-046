import two_in_one from '@shared/assets/brand/2in1.png';
import business from '@shared/assets/brand/business.png';
import gaming from '@shared/assets/brand/gaming.png';
import ultraabook from '@shared/assets/brand/ultraabook.png';
import under30000 from '@shared/assets/brand/under30000.png';
import { Title } from '@shared/components/ui';

function SectionOne() {
  return (
    <section className="mx-[80px]">
      <Title title="Shop By Use" style="text-[30px] mt-[92px] mb-[19px]" />
      <div className="grid grid-cols-1 md:grid-col-2 lg:grid-cols-4 xl:grid-cols-5 border-t border-t-(--color-line-strong) border-b border-b-(--color-line-soft) ">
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
            <img alt="Ultrabooks Laptops" src={ultraabook} className="w-[155px] h-[155px]" />
            <div className="mt-4">
              <h2 className="text-sm font-semibold text-(--color-ink)  pb-1">Ultrabooks</h2>
              <p>Under 1.4 kg, all-day battery</p>
            </div>
          </div>
          <div className="h-70 w-px bg-(--color-line-soft) mx-5"></div>
        </div>
        <div className="flex gap-3 ">
          <div className="pb-[10px] pt-[50px] mb-[10px]">
            <img alt="2-in-1 Laptops" src={two_in_one} className="w-[155px] h-[155px]" />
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
      </div>
    </section>
  );
}

export default SectionOne;
