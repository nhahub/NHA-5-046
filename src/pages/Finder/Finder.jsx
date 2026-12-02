import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import Breadcrumbs from '../../components/ui/Breadcrumbs';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import { PATHS } from '../../constants/routes';
import api from '../../utils/api';
import { scoreLaptops } from '../../utils/scoreLaptops';

const USAGE_OPTIONS = [
  { value: 'gaming', label: 'questions.usage.options.gaming' },
  { value: 'work', label: 'questions.usage.options.work' },
  { value: 'study', label: 'questions.usage.options.study' },
  { value: 'creative', label: 'questions.usage.options.creative' },
  { value: 'general', label: 'questions.usage.options.general' },
];

const PORTABILITY_OPTIONS = [
  { value: 'lightweight', label: 'questions.portability.options.lightweight' },
  { value: 'portable', label: 'questions.portability.options.portable' },
  { value: 'any', label: 'questions.portability.options.any' },
];

const SCREEN_OPTIONS = [
  { value: '13', label: 'questions.screen.options.13' },
  { value: '15', label: 'questions.screen.options.15' },
  { value: '17', label: 'questions.screen.options.17' },
  { value: 'any', label: 'questions.screen.options.any' },
];

// Page title row; its h1 is the page title and the p under it is muted.
const HEADER =
  'flex flex-wrap items-center justify-between gap-4 border-b border-ink pt-6 pb-4 [&_h1]:text-title-page [&_h1]:leading-title-page [&_h1]:font-semibold [&_h1]:tracking-title-page [&_p]:m-0 [&_p]:text-text-muted';

// One question: its labels are bold; the budget field is at most 200px wide.
const QUESTION =
  'flex flex-col gap-3 [&_:is(label,legend)]:text-ui [&_:is(label,legend)]:font-semibold [&_input[type=number]]:w-full [&_input[type=number]]:max-w-50 [&_input[type=number]]:rounded-md [&_input[type=number]]:border [&_input[type=number]]:border-line-strong [&_input[type=number]]:p-3';

// An answer: an outlined chip that turns blue on hover; full width on phones.
const OPTION =
  'flex cursor-pointer items-center gap-2 rounded-md border border-line px-4 py-3 transition-[border-color,background] duration-200 hover:border-blue hover:bg-surface-subtle max-[601px]:w-full max-[601px]:justify-center [&_input[type=radio]]:accent-blue';

function Finder() {
  const { t } = useTranslation('finder');
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Every laptop, scored on the device when the visitor submits the answers.
  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await api.get('/products', { params: { _limit: 100 } });
        setProducts(response.data);
      } catch {
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    getProducts();
  }, []);

  const [step, setStep] = useState('questions');
  const [answers, setAnswers] = useState({
    budget: '',
    usage: '',
    portability: '',
    screen: '',
  });
  const [results, setResults] = useState([]);

  const handleChange = (field, value) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const filtered = scoreLaptops(products, answers);
    setResults(filtered);
    setStep('results');
  };

  const handleReset = () => {
    setAnswers({ budget: '', usage: '', portability: '', screen: '' });
    setResults([]);
    setStep('questions');
  };

  if (step === 'questions') {
    return (
      <Container className="max-w-200! pt-6 pb-16">
        <Breadcrumbs
          items={[
            { label: t('breadcrumb.home'), to: PATHS.HOME },
            { label: t('breadcrumb.finder') },
          ]}
        />

        <header className={HEADER}>
          <h1>{t('title')}</h1>
          <p>{t('subtitle')}</p>
        </header>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-8">
          <div className={QUESTION}>
            <label htmlFor="budget">{t('questions.budget.label')}</label>
            <input
              id="budget"
              type="number"
              placeholder={t('questions.budget.placeholder')}
              value={answers.budget}
              onChange={(e) => handleChange('budget', e.target.value)}
              min="0"
              step="1000"
            />
            <span className="text-small text-text-muted">{t('questions.budget.help')}</span>
          </div>

          <div className={QUESTION}>
            <legend>{t('questions.usage.label')}</legend>
            <div className="flex flex-wrap gap-3 max-[601px]:flex-col">
              {USAGE_OPTIONS.map((opt) => (
                <label key={opt.value} className={OPTION}>
                  <input
                    type="radio"
                    name="usage"
                    value={opt.value}
                    checked={answers.usage === opt.value}
                    onChange={(e) => handleChange('usage', e.target.value)}
                  />
                  <span>{t(opt.label)}</span>
                </label>
              ))}
            </div>
          </div>

          <div className={QUESTION}>
            <legend>{t('questions.portability.label')}</legend>
            <div className="flex flex-wrap gap-3 max-[601px]:flex-col">
              {PORTABILITY_OPTIONS.map((opt) => (
                <label key={opt.value} className={OPTION}>
                  <input
                    type="radio"
                    name="portability"
                    value={opt.value}
                    checked={answers.portability === opt.value}
                    onChange={(e) => handleChange('portability', e.target.value)}
                  />
                  <span>{t(opt.label)}</span>
                </label>
              ))}
            </div>
          </div>

          <div className={QUESTION}>
            <legend>{t('questions.screen.label')}</legend>
            <div className="flex flex-wrap gap-3 max-[601px]:flex-col">
              {SCREEN_OPTIONS.map((opt) => (
                <label key={opt.value} className={OPTION}>
                  <input
                    type="radio"
                    name="screen"
                    value={opt.value}
                    checked={answers.screen === opt.value}
                    onChange={(e) => handleChange('screen', e.target.value)}
                  />
                  <span>{t(opt.label)}</span>
                </label>
              ))}
            </div>
          </div>

          <Button type="submit" size="xl" fullWidth className="mt-4" disabled={isLoading}>
            {isLoading ? 'Loading...' : t('button.find')}
          </Button>
        </form>
      </Container>
    );
  }

  return (
    <Container className="max-w-200! pt-6 pb-16">
      <Breadcrumbs
        items={[{ label: t('breadcrumb.home'), to: PATHS.HOME }, { label: t('breadcrumb.finder') }]}
      />

      <header className={HEADER}>
        <h1>{t('results.title')}</h1>
        <Button variant="outline" onClick={handleReset}>
          {t('button.reset')}
        </Button>
      </header>

      {results.length === 0 ? (
        <div className="p-12 text-center text-text-muted [&_p]:mb-6">
          <p>{t('results.empty')}</p>
          <Button variant="outline" onClick={handleReset}>
            {t('button.reset')}
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
          {results.map(({ product, score, reasons }) => (
            <article key={product.id} className="min-w-0">
              <div className="flex flex-col overflow-hidden rounded-lg border border-line bg-surface">
                <img
                  src={product.images?.[0]}
                  alt={product.name}
                  className="h-45 w-full rounded-md bg-surface-media object-contain"
                />
                <div className="flex flex-1 flex-col gap-3 p-4">
                  <span className="font-mono text-mono-label text-text-muted uppercase">
                    {product.brand}
                  </span>
                  <h3 className="m-0 text-card-title leading-card-title font-semibold">
                    {product.name}
                  </h3>
                  <p className="m-0 text-small font-semibold text-blue">Score: {score}</p>
                  <div className="flex flex-wrap gap-2">
                    {reasons.map((reason) => (
                      <span
                        key={reason}
                        className="rounded-full px-2 py-0.5 text-caption text-blue"
                      >
                        {t(`results.reasons.${reason}`)}
                      </span>
                    ))}
                  </div>
                  <div className="text-price-line font-semibold text-ink">
                    {product.price.toLocaleString()} EGP
                  </div>
                  <Button to={`/products/${product.id}`} size="lg" fullWidth>
                    View Details
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </Container>
  );
}

export default Finder;
