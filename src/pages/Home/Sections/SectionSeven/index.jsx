import { useTranslation } from 'react-i18next';

function SectionSeven() {
  const { t } = useTranslation('home');

  return (
    <section className="border-t border-b border-line-soft my-30 ">
      <div className="mx-20 grid gap-3 grid-cols-4 md:grid-cols-9 py-6">
        <p className="text-ink text-body font-semibold">{t('brands.label')}</p>
        <p className="text-text-muted font-semibold text-body text-center">ASUS</p>
        <p className="text-text-muted font-semibold text-body text-center">DELL</p>
        <p className="text-text-muted font-semibold text-body text-center">HP</p>
        <p className="text-text-muted font-semibold text-body text-center">LENOVO</p>
        <p className="text-text-muted font-semibold text-body text-center">ACER</p>
        <p className="text-text-muted font-semibold text-body text-center">MSI</p>
        <p className="text-text-muted font-semibold text-body text-center">APPLE</p>
        <p className="text-text-muted font-semibold text-body text-center">MICROSOFT</p>
      </div>
    </section>
  );
}

export default SectionSeven;
