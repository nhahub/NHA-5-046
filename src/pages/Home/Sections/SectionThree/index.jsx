import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import Container from '../../../../components/ui/Container';
import Title from '../../../../components/ui/Title';
import { PATHS } from '../../../../constants/routes';
import { formatNumber } from '../../../../utils/formatPrice';

// The first Finder question, as Figma shows it. Each answer opens the Finder.
const USES = ['study', 'office', 'gaming', 'design', 'programming', 'everything'];
const QUESTION_COUNT = 4;

// Gold link with ink text; it needs its own hover colour (the base a:hover is blue).
const START_LINK =
  'inline-flex items-center gap-2 self-start rounded-lg bg-gold px-5 py-3.5 font-bold text-ink hover:brightness-110 hover:text-ink';
const OPTION =
  'flex h-full flex-col items-start gap-0.5 rounded-md border px-3.5 py-2.5 text-start hover:border-ink';

/** Laptop Finder teaser: the pitch on the dark half, question 1 of 4 on the light half. */
function SectionThree() {
  const { t, i18n } = useTranslation('home');
  const lang = i18n.language;

  return (
    <Container as="section" className="my-[72px]">
      {/* Stacked on phones and tablets, side by side on desktop. */}
      <div className="grid overflow-hidden rounded-lg border border-ink xl:grid-cols-2">
        <div className="flex flex-col gap-5 bg-ink px-6 py-8 md:px-11 md:py-10">
          <p className="flex items-center gap-2 font-mono text-[12px] text-on-ink">
            <span className="size-2 bg-gold" aria-hidden="true"></span>
            {t('finder.eyebrow')}
          </p>
          {/* Not Title: Title sets text-ink, and two colour classes on one element clash. */}
          <h2 className="max-w-120 text-[28px] leading-[1.15] font-semibold whitespace-pre-line text-surface md:text-[40px]">
            {t('finder.title')}
          </h2>
          <p className="max-w-110 text-ui text-on-ink-muted">{t('finder.text')}</p>
          <Link to={PATHS.FINDER} className={START_LINK}>
            {t('finder.start')}
            <span className="rtl:-scale-x-100" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
        <div className="bg-surface px-6 py-8 md:px-11 md:py-10">
          <div className="flex justify-between font-mono text-[12px] text-text-muted">
            <p>
              {t('finder.step', {
                step: formatNumber(1, lang),
                total: formatNumber(QUESTION_COUNT, lang),
              })}
            </p>
            <p>{t('finder.topic')}</p>
          </div>
          <div className="flex gap-1 pt-3 pb-6" aria-hidden="true">
            <div className="h-0.5 flex-1 bg-ink"></div>
            <div className="h-0.5 flex-1 bg-line"></div>
            <div className="h-0.5 flex-1 bg-line"></div>
            <div className="h-0.5 flex-1 bg-line"></div>
          </div>
          <Title as="h3" title={t('finder.question')} style="text-[22px] pb-5" />
          <ul className="m-0 grid list-none gap-2 p-0 md:grid-cols-2">
            {USES.map((use) => (
              <li key={use}>
                {/* Gaming is shown picked, like Figma. */}
                <Link
                  to={PATHS.FINDER}
                  className={`${OPTION} ${use === 'gaming' ? 'border-ink bg-gold/15' : 'border-line bg-surface'}`}
                >
                  <span className="text-ui font-semibold text-ink">
                    {t(`finder.uses.${use}.name`)}
                  </span>
                  <span className="text-[12px] text-text-muted">
                    {t(`finder.uses.${use}.text`)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  );
}

export default SectionThree;
