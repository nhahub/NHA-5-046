import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import logo from '../../assets/worktech-logo.png';
import { PATHS } from '../../constants/routes';

/**
 * The mark (a transparent PNG) and the "workTECH" wordmark, linking home. onInk (footer): a
 * white wordmark; otherwise "work" red and "TECH" blue.
 */
function Logo({ onInk = false, onClick }) {
  const { t } = useTranslation();

  return (
    <Link
      to={PATHS.HOME}
      className="inline-flex flex-none items-center gap-2.5"
      aria-label={t('app.name')}
      onClick={onClick}
    >
      <img src={logo} alt="" className="size-11 object-contain" />
      <span
        className={`text-h3 font-bold tracking-[-0.02em] ${onInk ? 'text-surface' : ''}`}
        aria-hidden="true"
      >
        {onInk ? (
          'workTECH'
        ) : (
          <>
            <span className="text-red">work</span>
            <span className="text-blue">TECH</span>
          </>
        )}
      </span>
    </Link>
  );
}

export default Logo;
