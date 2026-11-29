import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import styles from './Finder.module.css';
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
      <Container className={styles.page}>
        <Breadcrumbs
          items={[
            { label: t('breadcrumb.home'), to: PATHS.HOME },
            { label: t('breadcrumb.finder') },
          ]}
        />

        <header className={styles.header}>
          <h1>{t('title')}</h1>
          <p>{t('subtitle')}</p>
        </header>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.question}>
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
            <span className={styles.help}>{t('questions.budget.help')}</span>
          </div>

          <div className={styles.question}>
            <legend>{t('questions.usage.label')}</legend>
            <div className={styles.options}>
              {USAGE_OPTIONS.map((opt) => (
                <label key={opt.value} className={styles.option}>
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

          <div className={styles.question}>
            <legend>{t('questions.portability.label')}</legend>
            <div className={styles.options}>
              {PORTABILITY_OPTIONS.map((opt) => (
                <label key={opt.value} className={styles.option}>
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

          <div className={styles.question}>
            <legend>{t('questions.screen.label')}</legend>
            <div className={styles.options}>
              {SCREEN_OPTIONS.map((opt) => (
                <label key={opt.value} className={styles.option}>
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

          <Button
            type="submit"
            size="xl"
            fullWidth
            className={styles.submitButton}
            disabled={isLoading}
          >
            {isLoading ? 'Loading...' : t('button.find')}
          </Button>
        </form>
      </Container>
    );
  }

  return (
    <Container className={styles.page}>
      <Breadcrumbs
        items={[{ label: t('breadcrumb.home'), to: PATHS.HOME }, { label: t('breadcrumb.finder') }]}
      />

      <header className={styles.header}>
        <h1>{t('results.title')}</h1>
        <Button variant="outline" onClick={handleReset}>
          {t('button.reset')}
        </Button>
      </header>

      {results.length === 0 ? (
        <div className={styles.empty}>
          <p>{t('results.empty')}</p>
          <Button variant="outline" onClick={handleReset}>
            {t('button.reset')}
          </Button>
        </div>
      ) : (
        <div className={styles.resultsGrid}>
          {results.map(({ product, score, reasons }) => (
            <article key={product.id} className={styles.resultCard}>
              <div className={styles.resultCardInner}>
                <img src={product.images?.[0]} alt={product.name} className={styles.resultImage} />
                <div className={styles.resultContent}>
                  <span className={styles.resultBrand}>{product.brand}</span>
                  <h3 className={styles.resultName}>{product.name}</h3>
                  <p className={styles.resultScore}>Score: {score}</p>
                  <div className={styles.resultReasons}>
                    {reasons.map((reason) => (
                      <span key={reason} className={styles.reasonBadge}>
                        {t(`results.reasons.${reason}`)}
                      </span>
                    ))}
                  </div>
                  <div className={styles.resultPrice}>{product.price.toLocaleString()} EGP</div>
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
