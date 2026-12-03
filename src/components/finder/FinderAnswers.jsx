import { useTranslation } from 'react-i18next';

import { FINDER_QUESTIONS } from '../../constants/finder';
import Button from '../ui/Button';

/** "Your answers" beside the questions: each answer with Edit, and the neutrality note. */
function FinderAnswers({ answers, onEdit }) {
  const { t } = useTranslation('finder');

  return (
    <aside
      className="rounded-lg border border-line bg-surface p-5 xl:sticky xl:top-6"
      aria-labelledby="finder-answers-title"
    >
      <h2
        id="finder-answers-title"
        className="border-b border-line pb-3 font-mono text-mono-label font-normal text-text-muted uppercase"
      >
        {t('answers.title')}
      </h2>
      <dl className="m-0">
        {FINDER_QUESTIONS.map((question, index) => {
          const answer = answers[question.id];
          return (
            <div
              key={question.id}
              className="flex items-center justify-between gap-3 border-b border-line py-3"
            >
              <div className="flex min-w-0 flex-col">
                <dt className="font-mono text-mono-xs text-text-muted uppercase">
                  {t(`questions.${question.id}.label`)}
                </dt>
                <dd
                  className={answer ? 'text-ui font-semibold text-ink' : 'text-ui text-text-muted'}
                >
                  {answer
                    ? t(`questions.${question.id}.options.${answer}.title`)
                    : t('answers.none')}
                </dd>
              </div>
              <Button
                variant="link"
                onClick={() => onEdit(index)}
                aria-label={t('answers.editLabel', {
                  question: t(`questions.${question.id}.label`),
                })}
              >
                {t('answers.edit')}
              </Button>
            </div>
          );
        })}
      </dl>
      <p className="mt-3 text-caption text-text-muted">{t('answers.note')}</p>
    </aside>
  );
}

export default FinderAnswers;
