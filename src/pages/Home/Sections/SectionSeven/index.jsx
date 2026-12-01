import { useTranslation } from 'react-i18next';

import Container from '../../../../components/ui/Container';

function SectionSeven() {
  const { t } = useTranslation('home');

  return (
    <section className="border-t border-b border-line-soft my-30 ">
      <Container className="grid grid-cols-3 gap-3 py-6 md:grid-cols-9">
        <p className="text-ink text-body font-semibold">{t('brands.label')}</p>
        <p className="text-text-muted font-semibold text-body text-center">ASUS</p>
        <p className="text-text-muted font-semibold text-body text-center">DELL</p>
        <p className="text-text-muted font-semibold text-body text-center">HP</p>
        <p className="text-text-muted font-semibold text-body text-center">LENOVO</p>
        <p className="text-text-muted font-semibold text-body text-center">ACER</p>
        <p className="text-text-muted font-semibold text-body text-center">MSI</p>
        <p className="text-text-muted font-semibold text-body text-center">APPLE</p>
        <p className="text-text-muted font-semibold text-body text-center">MICROSOFT</p>
      </Container>
    </section>
  );
}

export default SectionSeven;
