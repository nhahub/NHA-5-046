import Title from '../../../../components/ui/Title';
function SectionEight() {
  return (
    <section className="mx-20 mb-7 flex flex-col justify-between items-center gap-3 lg:flex lg:flex-row">
      <div>
        <Title title="Price drops, once a week" style="text-[22px]" />
        <p className="text-text-muted text-body pt-3">
          One email on Thursdays. Unsubscribe from any email.
        </p>
      </div>
      <div className="flex flex-col lg:flex-row justify-center items-center gap-1">
        <input
          placeholder="you@example.com"
          type="email"
          className="w-auto border border-line-strong rounded-lg outline-none h-12 px-3 md:w-[600px] min-w-0"
        ></input>
        <button className=" inline-flex items-center justify-center px-6 py-3 rounded-lg bg-ink text-surface cursor-pointer hover:brightness-120">
          Subscribe
        </button>
      </div>
    </section>
  );
}

export default SectionEight;
