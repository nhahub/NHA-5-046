import { useTranslation } from 'react-i18next';

import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import SectionHeader from '../../components/ui/SectionHeader';
import Title from '../../components/ui/Title';
import { PATHS } from '../../constants/routes';

const FACTS = ['track', 'team', 'demo'];
const PRINCIPLES = ['specs', 'pricing', 'tools'];
const SPECS = ['ui', 'state', 'data', 'quality', 'hosting'];
// Each member's number circle, in Figma's colours.
const MEMBERS = [
  { key: 'member1', color: 'bg-ink' },
  { key: 'member2', color: 'bg-blue' },
  { key: 'member3', color: 'bg-navy' },
  { key: 'member4', color: 'bg-value' },
  { key: 'member5', color: 'bg-success' },
  { key: 'member6', color: 'bg-text-muted' },
];
// Figma: done = ink bar and green date, now = blue, next = grey. The text is in about.json.
const MILESTONE_STYLES = {
  done: { bar: 'border-ink', date: 'text-success' },
  now: { bar: 'border-blue', date: 'text-blue' },
  next: { bar: 'border-line', date: 'text-text-muted' },
};
const MILESTONES = [
  { key: 'planning', state: 'done' },
  { key: 'design', state: 'done' },
  { key: 'implementation', state: 'done' },
  { key: 'testing', state: 'now' },
];

const MONO_LABEL = 'font-mono text-caption text-text-muted uppercase';

/** About (Figma 13): the project, its principles, how it is built, the team and the milestones. */
function About() {
  const { t } = useTranslation('about');

  return (
    <>
      <section className="border-b border-line">
        <Container className="grid grid-cols-[minmax(0,1fr)] items-end gap-12 py-16 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex flex-col gap-5">
            <Breadcrumbs
              items={[
                { label: t('breadcrumb.home'), to: PATHS.HOME },
                { label: t('breadcrumb.about') },
              ]}
            />
            <Title
              as="h1"
              title={t('hero.title')}
              style="m-0 text-title-page leading-display tracking-display xl:text-display"
            />
            <p className="m-0 max-w-155 text-lead leading-lead text-text-body">
              {t('hero.description')}
            </p>
          </div>
          <dl className="m-0 grid grid-cols-1 border-t border-ink md:grid-cols-3">
            {FACTS.map((fact, index) => (
              <div
                key={fact}
                className={
                  index === 0 ? 'pt-4 pe-3' : 'pt-4 pe-3 md:border-s md:border-line md:ps-3'
                }
              >
                <dt className={MONO_LABEL}>{t(`hero.meta.${fact}.label`)}</dt>
                <dd className="m-0 mt-1.5 font-semibold">{t(`hero.meta.${fact}.value`)}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Container as="section" className="pt-16">
        <SectionHeader number={t('principles.number')} title={t('principles.title')} />
        <div className="grid grid-cols-1 gap-px border-b border-line bg-line md:grid-cols-2 xl:grid-cols-3">
          {PRINCIPLES.map((item) => (
            <div
              key={item}
              className="flex flex-col gap-2.5 bg-surface px-6 py-7 first:ps-0 md:last:col-span-2 xl:last:col-span-1"
            >
              <span className="font-mono text-caption text-blue uppercase">
                {t(`principles.items.${item}.tag`)}
              </span>
              <h3 className="text-price font-semibold">{t(`principles.items.${item}.title`)}</h3>
              <p className="m-0 text-body leading-[1.65] text-text-muted">
                {t(`principles.items.${item}.description`)}
              </p>
            </div>
          ))}
        </div>
      </Container>

      <Container
        as="section"
        className="grid grid-cols-[minmax(0,1fr)] gap-12 pt-16 xl:grid-cols-2"
      >
        <div>
          <SectionHeader number={t('architecture.number')} title={t('architecture.title')} />
          <p className="m-0 mt-4 text-body leading-[1.7] text-text-body">
            {t('architecture.description')}
          </p>
        </div>
        <dl className="m-0 self-start border-t border-ink">
          {SPECS.map((spec) => (
            <div
              key={spec}
              className="flex items-center justify-between gap-4 border-b border-line py-3"
            >
              <dt className={MONO_LABEL}>{t(`architecture.specs.${spec}.label`)}</dt>
              <dd className="m-0 text-end text-ui">{t(`architecture.specs.${spec}.value`)}</dd>
            </div>
          ))}
        </dl>
      </Container>

      <Container as="section" className="pt-16">
        <SectionHeader
          number={t('team.number')}
          title={t('team.title')}
          action={<span className={`hidden md:inline ${MONO_LABEL}`}>{t('team.subtitle')}</span>}
        />
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 pt-6 md:grid-cols-2 xl:grid-cols-3">
          {MEMBERS.map(({ key, color }) => (
            <li key={key} className="flex items-center gap-4 rounded-lg border border-line p-5">
              <span
                className={`flex size-14 flex-none items-center justify-center rounded-full font-mono text-ui font-semibold text-surface ${color}`}
                aria-hidden="true"
              >
                {t(`team.members.${key}.number`)}
              </span>
              <span className="flex flex-col gap-1">
                <b className="text-card-title font-semibold">{t(`team.members.${key}.name`)}</b>
                <span className="text-small leading-[1.5] text-text-muted">
                  {t(`team.members.${key}.role`)}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Container>

      <Container as="section" className="pt-16 pb-18">
        <SectionHeader number={t('milestones.number')} title={t('milestones.title')} />
        <ol className="m-0 grid list-none grid-cols-1 p-0 md:grid-cols-2 xl:grid-cols-4">
          {MILESTONES.map(({ key, state }) => {
            const style = MILESTONE_STYLES[state];
            const status = t(`milestones.items.${key}.status`);
            return (
              <li key={key} className={`mt-6 border-t-3 pt-3.5 pe-4 ${style.bar}`}>
                <span className={`font-mono text-caption uppercase ${style.date}`}>
                  {t(`milestones.items.${key}.date`)}
                  {status && ` · ${status}`}
                </span>
                <b className="mt-1.5 block font-semibold">{t(`milestones.items.${key}.title`)}</b>
                <span className="text-small text-text-muted">
                  {t(`milestones.items.${key}.description`)}
                </span>
              </li>
            );
          })}
        </ol>
      </Container>

      {/* The ink band meets the footer (Figma): -mb-18 cancels the footer's top margin. */}
      <section className="-mb-18 border-b border-ink-line bg-ink">
        <Container className="flex flex-col items-start justify-between gap-5 py-12 md:flex-row md:items-center">
          <h2 className="m-0 max-w-160 text-h2-sm leading-h2-sm font-semibold tracking-h2-sm text-surface xl:text-h2 xl:leading-h2 xl:tracking-h2">
            {t('cta.title')}
          </h2>
          <div className="flex flex-wrap gap-2.5">
            <Button to={PATHS.FINDER} variant="gold" size="lg">
              {t('cta.button.finder')}
            </Button>
            <Button to={PATHS.PRODUCTS} variant="inverse" size="lg">
              {t('cta.button.browse')}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

export default About;
