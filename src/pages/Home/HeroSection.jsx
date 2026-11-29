import { useTranslation } from 'react-i18next';

import Title from '../../components/ui/Title';

/** Top of Home: the eyebrow, the big title and the intro line. The second column is for the picture. */
function HeroSection() {
  const { t } = useTranslation('home');

  return (
    <section className="flex">
      <div>
        <p className="text-caption whitespace-pre text-text-muted">{t('hero.eyebrow')}</p>
        <Title title={t('hero.title')} style="text-display" />
        <p className="text-lead text-text-muted">{t('hero.text')}</p>
      </div>
      <div></div>
    </section>
  );
}

export default HeroSection;
