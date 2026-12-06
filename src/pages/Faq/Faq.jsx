import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import Accordion from '../../components/ui/Accordion';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import EmptyState from '../../components/ui/EmptyState';
import Icon from '../../components/ui/Icon';
import Title from '../../components/ui/Title';
import { PATHS } from '../../constants/routes';
import { policyValues } from '../../utils/policyValues';

const TOPICS = ['orders', 'delivery', 'payments', 'warranty', 'returns', 'tools'];
const QUESTIONS = [
  { id: 'changeOrder', topic: 'orders' },
  { id: 'trackOrder', topic: 'orders' },
  { id: 'deliveryTime', topic: 'delivery' },
  { id: 'deliveryOutsideCairo', topic: 'delivery' },
  { id: 'installments', topic: 'payments' },
  { id: 'cod', topic: 'payments' },
  { id: 'warrantyCover', topic: 'warranty' },
  { id: 'warrantyClaim', topic: 'warranty' },
  { id: 'returnLaptop', topic: 'returns' },
  { id: 'refundTime', topic: 'returns' },
  { id: 'valueScore', topic: 'tools' },
  { id: 'finderRanking', topic: 'tools' },
];

// Topics: chips in a row that scrolls; from 1200px a list down the side, the chosen one with a bar.
const TOPIC_LIST =
  'flex gap-2 overflow-x-auto pb-1 xl:flex-col xl:gap-0 xl:overflow-visible xl:border-t xl:border-ink xl:pb-0';
const TOPIC =
  'flex min-h-11 flex-none cursor-pointer items-center justify-between gap-3 rounded-md border border-line-strong bg-surface px-3 text-ui font-medium text-ink aria-pressed:bg-surface-media xl:min-h-11.5 xl:rounded-none xl:border-0 xl:border-b xl:border-s-3 xl:border-b-line xl:border-s-transparent xl:aria-pressed:border-s-ink';

/** FAQ (Figma 15): search and topics over the questions, then "Still stuck?". */
function Faq() {
  const { t, i18n } = useTranslation('faq');
  const [topic, setTopic] = useState('all');
  const [query, setQuery] = useState('');
  const values = policyValues(i18n.language);

  const questions = QUESTIONS.map(({ id, topic: questionTopic }) => ({
    id,
    topic: questionTopic,
    title: t(`questions.${id}.question`),
    content: t(`questions.${id}.answer`, values),
    category: t(`tags.${questionTopic}`),
  }));
  const words = query.trim().toLowerCase();
  const shown = questions.filter(
    (question) =>
      (topic === 'all' || question.topic === topic) &&
      `${question.title} ${question.content}`.toLowerCase().includes(words),
  );
  const countOf = (id) =>
    id === 'all' ? questions.length : questions.filter((q) => q.topic === id).length;

  return (
    <>
      <section className="border-b border-line bg-surface-subtle">
        <Container className="flex flex-col gap-4.5 pt-12 pb-10">
          <Breadcrumbs
            items={[
              { label: t('breadcrumb.home'), to: PATHS.HOME },
              { label: t('breadcrumb.faq') },
            ]}
          />
          <Title
            as="h1"
            title={t('title')}
            style="m-0 text-h2 leading-title-help tracking-title-help xl:text-title-help"
          />
          <label className="flex h-14 w-full max-w-160 items-center gap-3 rounded-md border border-ink bg-surface px-4">
            <Icon name="search" className="text-text-muted" />
            <span className="sr-only">{t('searchLabel')}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('searchPlaceholder')}
              className="h-full min-w-0 flex-1 border-0 bg-transparent text-card-title text-ink placeholder:text-text-muted"
            />
          </label>
        </Container>
      </section>

      <Container className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 pt-8 xl:grid-cols-[240px_minmax(0,1fr)] xl:gap-10">
        <div className={TOPIC_LIST} role="group" aria-label={t('topicsLabel')}>
          {['all', ...TOPICS].map((id) => (
            <button
              key={id}
              type="button"
              className={TOPIC}
              aria-pressed={topic === id}
              onClick={() => setTopic(id)}
            >
              {t(`topics.${id}`)}
              <span className="font-mono text-caption text-text-muted">{countOf(id)}</span>
            </button>
          ))}
        </div>

        <div className="flex min-w-0 flex-col">
          <p
            className="m-0 border-b border-ink pb-3 font-mono text-caption text-text-muted uppercase"
            aria-live="polite"
          >
            {t('count', { count: shown.length })}
          </p>
          {shown.length > 0 ? (
            <Accordion items={shown} />
          ) : (
            <EmptyState
              title={t('empty.title', { query: query.trim() })}
              text={t('empty.text')}
              action={
                <Button variant="outline" onClick={() => setQuery('')}>
                  {t('empty.clear')}
                </Button>
              }
            />
          )}

          <div className="mt-10 flex flex-col gap-4 rounded-lg border border-ink p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="m-0 text-lead font-semibold">{t('ctaBanner.title')}</p>
              <p className="m-0 mt-1 text-ui text-text-muted">{t('ctaBanner.description')}</p>
            </div>
            <Button to={PATHS.CONTACT} size="lg">
              {t('ctaBanner.button')}
            </Button>
          </div>
        </div>
      </Container>
    </>
  );
}

export default Faq;
