import { useTranslation } from 'react-i18next';

import Button from '../ui/Button';

// An answer card: the radio is hidden, the whole card is the target; chosen = gold tint, ink border.
const ANSWER =
  'flex cursor-pointer items-start gap-3 rounded-lg border border-line bg-surface p-4 hover:border-ink has-[input:checked]:border-ink has-[input:checked]:bg-gold-50 has-[input:checked]:shadow-selected has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-blue';

/** One Finder question: progress, the question, its answers, Back and Next. */
function FinderQuestion({ question, index, total, value, onAnswer, onBack, onNext, headingRef }) {
  const { t } = useTranslation('finder');
  const key = `questions.${question.id}`;
  const isLast = index === total - 1;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (value) onNext();
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex justify-between gap-4 font-mono text-mono-label text-text-muted uppercase">
        <span>{t('progress', { current: index + 1, total })}</span>
        <span>{t(`${key}.label`)}</span>
      </div>
      <div className="mt-2.5 grid grid-cols-4 gap-1" aria-hidden="true">
        {Array.from({ length: total }, (_, step) => (
          <span key={step} className={`h-1 ${step <= index ? 'bg-ink' : 'bg-line'}`} />
        ))}
      </div>

      <fieldset className="m-0 mt-7 min-w-0 border-0 p-0" aria-describedby="finder-help">
        <legend className="p-0">
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="text-h2 leading-h2 font-semibold tracking-h2 outline-none md:text-title-finder md:leading-title-finder md:tracking-title-finder"
          >
            {t(`${key}.title`)}
          </h2>
        </legend>
        <p id="finder-help" className="mt-2 text-lead leading-lead text-text-body">
          {t(`${key}.help`)}
        </p>

        <div className="mt-6 grid gap-2.5 md:grid-cols-2">
          {question.answers.map((answer, number) => (
            <label key={answer} className={ANSWER}>
              <input
                type="radio"
                name={`finder-${question.id}`}
                value={answer}
                checked={value === answer}
                onChange={() => onAnswer(answer)}
                className="sr-only"
              />
              <span className="pt-0.5 font-mono text-mono-label text-text-muted">
                {String(number + 1).padStart(2, '0')}
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[17px] leading-[1.35] font-semibold text-ink">
                  {t(`${key}.options.${answer}.title`)}
                </span>
                <span className="text-small text-text-muted">
                  {t(`${key}.options.${answer}.note`)}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 flex justify-between gap-3 border-t border-line pt-6">
        <Button variant="quiet" size="lg" onClick={onBack} disabled={index === 0}>
          {t('actions.back')}
        </Button>
        <Button type="submit" size="lg" disabled={!value}>
          {t(isLast ? 'actions.show' : 'actions.next')}
        </Button>
      </div>
    </form>
  );
}

export default FinderQuestion;
