import { useTranslation } from 'react-i18next';

import FinderResultCard from './FinderResultCard';
import { FINDER_QUESTIONS, FINDER_RESULTS } from '../../constants/finder';
import Button from '../ui/Button';
import EmptyState from '../ui/EmptyState';

// An answer chip: selecting it goes back to that question.
const CHIP =
  'inline-flex min-h-9 cursor-pointer items-center rounded-sm border border-line-strong bg-surface px-3 text-small font-semibold text-ink hover:border-ink';

/**
 * The short list after question 4: how many laptops match, the answers as chips, the best
 * FINDER_RESULTS laptops ranked, then Compare these and Start again.
 */
function FinderResults({
  matches,
  total,
  answers,
  headingRef,
  onEdit,
  onCompare,
  onRestart,
  onWiden,
}) {
  const { t } = useTranslation('finder');
  const shown = matches.slice(0, FINDER_RESULTS);
  const budget = t(`questions.budget.options.${answers.budget}.title`);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="font-mono text-mono-label text-text-muted uppercase">
          {t('results.eyebrow', { count: matches.length, total })}
        </p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-1.5 text-h2 leading-h2 font-semibold tracking-h2 outline-none md:text-title-page md:leading-title-page md:tracking-title-page"
        >
          {shown.length > 0 ? t('results.title', { count: shown.length }) : t('results.emptyTitle')}
        </h2>
      </div>

      <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label={t('results.answersLabel')}>
        {FINDER_QUESTIONS.map((question, index) => (
          <li key={question.id}>
            <button type="button" className={CHIP} onClick={() => onEdit(index)}>
              {t(`questions.${question.id}.options.${answers[question.id]}.title`)}
            </button>
          </li>
        ))}
      </ul>

      {shown.length === 0 ? (
        // The page title already says nothing fits; the box says what to change.
        <EmptyState
          title={t('results.emptyText')}
          action={
            answers.budget !== 'any' ? (
              <Button onClick={onWiden}>{t('actions.widen')}</Button>
            ) : (
              <Button variant="outline" onClick={onRestart}>
                {t('actions.restart')}
              </Button>
            )
          }
        />
      ) : (
        <>
          <ol className="m-0 flex list-none flex-col gap-4 p-0">
            {shown.map((result, index) => (
              <li key={result.product.id}>
                <FinderResultCard rank={index + 1} result={result} budget={budget} />
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-3">
            {shown.length > 1 && (
              <Button variant="gold" size="lg" onClick={() => onCompare(shown)}>
                {t('actions.compare', { count: shown.length })}
              </Button>
            )}
            <Button variant="outline" size="lg" onClick={onRestart}>
              {t('actions.restart')}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default FinderResults;
