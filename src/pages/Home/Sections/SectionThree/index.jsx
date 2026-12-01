import { Link } from 'react-router-dom';

import Title from '../../../../components/ui/Title';
import { PATHS } from '../../../../constants/routes';
function SectionThree() {
  return (
    <section className="mx-20 grid grid-cols-1 md:grid-cols-2 rounded-md py-7 gap-px">
      <div className="bg-ink rounded-lg flex flex-col">
        <div className="flex items-center gap-2 px-6 pt-3">
          <p className="text-on-ink-muted text-[12px]">Laptop Finder</p>
          <div className="size-2 bg-gold" aria-hidden="true"></div>
        </div>
        <div className="flex flex-col gap-3 py-5 px-7">
          <Title
            title="Four questions.
A short list that fits."
            style="text-[40px] font-semibold text-surface max-w-120"
          />
          <p className="text-on-ink-muted text-ui max-w-100">
            Tell us what you do, what you can spend and how often you carry it. We rank laptops
            against those answers and show why each one made the list.
          </p>
        </div>
        <div className="flex items-start py-5 px-7">
          <Link to={PATHS.FINDER}>
            <button className="text-ink bg-gold py-4 px-7 rounded-lg font-bold hover:brightness-110 cursor-pointer ">
              Start the Finder
            </button>
          </Link>
        </div>
      </div>
      <div className="bg-surface border border-ink-border rounded-lg">
        <p className="text-on-ink text-[12px] p-3 whitespace-pre">{`QUESTION    1  /    4`}</p>
        <div className="flex items-center gap-1 pt-3 pb-5 px-3">
          <div className="h-1 w-31 bg-ink-border rounded-lg"></div>
          <div className="h-1 w-31 bg-line rounded-lg"></div>
          <div className="h-1 w-31 bg-line rounded-lg"></div>
          <div className="h-1 w-31 bg-line rounded-lg"></div>
        </div>
        <Title title="What will you mostly use it for?" style="text-[22px] px-3 py-2" />
        <div className="grid grid-cols-2 gap-5 mx-6 py-5">
          <div className="flex flex-col gap-5 ">
            <button className="border border-line rounded-lg p-2 cursor-pointer">
              <div className="flex flex-col gap-1 items-start justify-center">
                <p className="text-ink font-semibold text-body">Study</p>
                <p className="text-text-muted text-[12px] ">Light, long battery</p>
              </div>
            </button>
            <button className="border border-line rounded-lg  p-2 cursor-pointer">
              <div className="flex flex-col gap-1 items-start justify-center">
                <p className="text-ink font-semibold text-body">Gaming</p>
                <p className="text-text-muted text-[12px] ">Dedicated GPU, high refresh</p>
              </div>
            </button>
            <button className="border border-line rounded-lg p-2 cursor-pointer">
              <div className="flex flex-col gap-1 items-start justify-center">
                <p className="text-ink font-semibold text-body">Programming</p>
                <p className="text-text-muted text-[12px] ">16GB+ RAM, fast SSD</p>
              </div>
            </button>
          </div>
          <div className="flex flex-col gap-5">
            <button className="border border-line rounded-lg  p-2 cursor-pointer">
              <div className="flex flex-col gap-1 items-start justify-center">
                <p className="text-ink font-semibold text-body">Office work</p>
                <p className="text-text-muted text-[12px] ">Keyboard, webcam, build</p>
              </div>
            </button>
            <button className="border border-line rounded-lg  p-2 cursor-pointer">
              <div className="flex flex-col gap-1 items-start justify-center">
                <p className="text-ink font-semibold text-body">Content creation</p>
                <p className="text-text-muted text-[12px] ">Color accuracy, performance</p>
              </div>
            </button>
            <button className="border border-line rounded-lg p-2 cursor-pointer">
              <div className="flex flex-col gap-1 items-start justify-center">
                <p className="text-ink font-semibold text-body">A bit of everything</p>
                <p className="text-text-muted text-[12px] ">Balanced all-rounder</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SectionThree;
