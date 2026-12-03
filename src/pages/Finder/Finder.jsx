import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import FinderAnswers from '../../components/finder/FinderAnswers';
import FinderQuestion from '../../components/finder/FinderQuestion';
import FinderResults from '../../components/finder/FinderResults';
import Button from '../../components/ui/Button';
import Container from '../../components/ui/Container';
import ErrorState from '../../components/ui/ErrorState';
import Skeleton from '../../components/ui/Skeleton';
import { FINDER_EXAMPLE, FINDER_QUESTIONS } from '../../constants/finder';
import { PATHS } from '../../constants/routes';
import { clearCompare, toggleCompare } from '../../redux/compareSlice';
import api from '../../utils/api';
import { scoreLaptops } from '../../utils/scoreLaptops';

const RESULTS = FINDER_QUESTIONS.length;
const NO_ANSWERS = { usage: '', budget: '', portability: '', screen: '' };

function Finder() {
  const { t } = useTranslation('finder');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reload, setReload] = useState(0);
  const [step, setStep] = useState(0);
  const [moved, setMoved] = useState(false);
  const [answers, setAnswers] = useState(NO_ANSWERS);
  const headingRef = useRef(null);

  // Every laptop, scored on the device once the 4 answers are in.
  useEffect(() => {
    let ignore = false;
    const getProducts = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await api.get('/products');
        if (!ignore) setProducts(response.data);
      } catch {
        if (!ignore) setError(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    getProducts();
    return () => {
      ignore = true;
    };
  }, [reload]);

  // A new question starts at the top, and screen readers hear it.
  useEffect(() => {
    if (!moved) return;
    window.scrollTo(0, 0);
    headingRef.current?.focus();
  }, [step, moved]);

  const goTo = (next) => {
    setStep(next);
    setMoved(true);
  };

  const answer = (id, value) => setAnswers((current) => ({ ...current, [id]: value }));

  // "Widen my budget": the next range up.
  const widen = () => {
    const budgets = FINDER_QUESTIONS[1].answers;
    answer('budget', budgets[Math.min(budgets.indexOf(answers.budget) + 1, budgets.length - 1)]);
  };

  const compareThese = (results) => {
    dispatch(clearCompare());
    results.forEach(({ product }) => dispatch(toggleCompare(product.id)));
    navigate(PATHS.COMPARE);
  };

  let results;
  if (step === RESULTS) {
    if (error) results = <ErrorState onRetry={() => setReload((count) => count + 1)} />;
    else if (loading) results = <Skeleton height={480} />;
    else {
      results = (
        <FinderResults
          matches={scoreLaptops(products, answers)}
          total={products.length}
          answers={answers}
          headingRef={headingRef}
          onEdit={goTo}
          onCompare={compareThese}
          onRestart={() => {
            setAnswers(NO_ANSWERS);
            goTo(0);
          }}
          onWiden={widen}
        />
      );
    }
  }

  return (
    <Container width="narrow" className="pt-8 pb-16">
      <h1 className="sr-only">{t('title')}</h1>
      {step === RESULTS ? (
        results
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 xl:grid-cols-[minmax(0,1fr)_300px] xl:gap-10">
          <div>
            <FinderQuestion
              question={FINDER_QUESTIONS[step]}
              index={step}
              total={FINDER_QUESTIONS.length}
              value={answers[FINDER_QUESTIONS[step].id]}
              onAnswer={(value) => answer(FINDER_QUESTIONS[step].id, value)}
              onBack={() => goTo(step - 1)}
              onNext={() => goTo(step + 1)}
              headingRef={headingRef}
            />
            <Button
              variant="link"
              className="mt-6"
              onClick={() => {
                setAnswers(FINDER_EXAMPLE);
                goTo(RESULTS);
              }}
            >
              {t('actions.example')}
            </Button>
          </div>
          <FinderAnswers answers={answers} onEdit={goTo} />
        </div>
      )}
    </Container>
  );
}

export default Finder;
