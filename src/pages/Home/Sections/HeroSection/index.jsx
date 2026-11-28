import { Title } from '@shared/components/ui';

function Hero() {
  return (
    <section className="flex">
      <div>
        <p className="text-(--color-text-muted) text-[12px] whitespace-pre">{`WORK TECH  /  LAPTOPS`}</p>
        <Title
          title="Laptops, specified
properly."
          style="text-[60px] whitespace-wrap"
        />
        <p className="text-(--color-text-muted) text-[17px]">
          Every listing shows the full spec sheet, a value score and the real monthly installment.
          Compare up to three side by side, or let the Finder narrow it down for you.
        </p>
      </div>
      <div></div>
    </section>
  );
}

export default Hero;
