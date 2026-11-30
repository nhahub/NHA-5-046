import { useTranslation } from 'react-i18next';

const DOT = 'inline-block size-3 animate-dot-wave rounded-full';

function Loading() {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-center gap-3">
      <div className="text-[30px] font-bold text-navy">{t('status.loadingWord')}</div>
      <div className="inline-flex items-center gap-2">
        <span className={`${DOT} bg-navy [animation-delay:-0.3s]`} />
        <span className={`${DOT} bg-blue [animation-delay:-0.15s]`} />
        <span className={`${DOT} bg-sky`} />
      </div>
    </div>
  );
}

export default Loading;
