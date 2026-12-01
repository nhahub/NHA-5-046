import Icon from '../Icon';

import styles from './Toast.module.css';

/** Short confirmation. tone: success | error. Shown through useToast, never rendered directly. */
function Toast({ title, tone = 'success', isExiting = false }) {
  return (
    <div
      className={[styles.toast, tone === 'error' && styles.error, isExiting && styles.exiting]
        .filter(Boolean)
        .join(' ')}
      data-testid="toast-notification"
    >
      <span className={styles.iconWrap} aria-hidden="true">
        <Icon name={tone === 'error' ? 'close' : 'check'} size={14} strokeWidth={2.5} />
      </span>
      <span className={styles.title}>{title}</span>
    </div>
  );
}

export default Toast;
