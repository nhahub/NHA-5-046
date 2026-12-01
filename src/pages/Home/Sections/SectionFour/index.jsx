import { Link } from 'react-router-dom';

import Title from '../../../../components/ui/Title';
import { categoryPath } from '../../../../constants/routes';
function SectionFour() {
  return (
    <section className="mx-20 mt-18 bg-ink grid grid-cols-1 md:grid-cols-2 rounded-md py-7 gap-5">
      <div className="flex flex-col justify-center px-5 ">
        <p className="text-[12px] text-gold font-mono">GAMING WEEK</p>
        <Title
          title="Up to 20% off selected RTX laptops"
          style="text-[20px] md:text-[28px] xl:text-[36px] text-surface font-bold"
        />
      </div>
      <div className="flex flex-col xl:flex-row justify-between items-center gap-5 px-5">
        <div className="flex justify-center items-center gap-3">
          <div className="w-16 h-16 border border-ink-border flex justify-center items-center flex-col">
            <h4 className="text-surface text-h2-sm">07</h4>
            <p className="text-line-strong text-[10px]">DAYS</p>
          </div>
          <div className="w-16 h-16 border border-ink-border flex justify-center items-center flex-col">
            <h4 className="text-surface text-h2-sm">14</h4>
            <p className="text-line-strong text-[10px]">HRS</p>
          </div>
          <div className="w-16 h-16 border border-ink-border flex justify-center items-center flex-col">
            <h4 className="text-surface text-h2-sm">36</h4>
            <p className="text-line-strong text-[10px]">MIN</p>
          </div>
        </div>

        <div className="flex justify-center items-center px-5 w-full md:w-auto">
          <Link to={categoryPath('deals')}>
            <button className="  text-ink bg-surface px-6 py-3 rounded-lg cursor-pointer hover:bg-gold-hover transition duration-200 ease-linear font-bold">
              See the deals
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default SectionFour;
