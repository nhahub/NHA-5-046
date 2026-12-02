import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import Container from '../../../../components/ui/Container';
import Title from '../../../../components/ui/Title';

/** Newsletter sign-up. A demo store: the email is not sent anywhere, the visitor sees a thank-you. */
function SectionEight() {
  const { t } = useTranslation('home');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubscribed(true);
    setEmail('');
  };

  return (
    <Container
      as="section"
      className="mb-7 flex flex-col items-center justify-between gap-3 xl:flex-row"
    >
      <div>
        <Title as="h2" title={t('newsletter.title')} style="text-[22px]" />
        <p className="pt-3 text-body text-text-muted">{t('newsletter.text')}</p>
      </div>
      <div className="flex w-full flex-col gap-2 xl:w-auto">
        <form onSubmit={handleSubmit} className="flex w-full items-center gap-1">
          <label htmlFor="newsletter-email" className="sr-only">
            {t('newsletter.label')}
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={t('newsletter.placeholder')}
            className="h-12 min-w-0 flex-1 rounded-lg border border-line-strong px-3 xl:w-[600px] xl:flex-none"
          />
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-ink px-6 py-3 text-surface hover:brightness-120"
          >
            {t('newsletter.subscribe')}
          </button>
        </form>
        <p role="status" className="text-small text-success">
          {subscribed ? t('newsletter.done') : ''}
        </p>
      </div>
    </Container>
  );
}

export default SectionEight;
