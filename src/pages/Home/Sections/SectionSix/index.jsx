import Title from '../../../../components/ui/Title';

function SectionSix() {
  return (
    <section className="mx-20 ">
      <Title title="How we sell laptops" style="text-[30px]" />
      <div className="grid gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 border-t border-t-ink-line border-b border-b-line-soft">
        <div className="flex flex-col justify-between gap-4 py-4 border-r border-r-line-soft">
          <p className="text-blue text-[12px]">SPEC SHEET</p>
          <h3 className="text-[17px] text-(--color-ink) font-semibold mt-3">
            Full specs on every listing
          </h3>
          <p className="text-ui text-text-muted max-w-69">
            Processor model, RAM type, storage, panel and ports. No “high performance” without the
            numbers behind it.
          </p>
        </div>
        <div className="flex flex-col justify-between gap-4  py-4  border-r border-r-line-soft">
          <p className="text-blue text-[12px]">COMPARE</p>
          <h3 className="text-[17px] text-(--color-ink) font-semibold">Three side by side</h3>
          <p className="text-ui text-text-muted max-w-69">
            Rows line up spec by spec, and the stronger value in each row is marked.
          </p>
        </div>
        <div className="flex flex-col justify-between gap-4 py-4  border-r border-r-line-soft">
          <p className="text-blue text-[12px]">INSTALLMENTS</p>
          <h3 className="text-[17px] text-(--color-ink) font-semibold">
            The monthly figure, upfront
          </h3>
          <p className="text-ui text-text-muted max-w-69">
            Plans from 6 to 36 months, shown under every price before you reach checkout.
          </p>
        </div>
        <div className="flex flex-col justify-between gap-4 py-4 ">
          <p className="text-blue text-[12px]">DELIVERY</p>
          <h3 className="text-[17px] text-(--color-ink) font-semibold">Free over 1,000 EGP</h3>
          <p className="text-ui text-text-muted max-w-69">
            Tracked from the moment you order. Express next-day option in Cairo and Giza.
          </p>
        </div>
      </div>
    </section>
  );
}

export default SectionSix;
