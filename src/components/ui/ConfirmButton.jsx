import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import Button from './Button';

/** A danger action that asks first. `name` is what screen readers hear when `label` is not enough. */
function ConfirmButton({
  label,
  name,
  question,
  confirmLabel = label,
  onConfirm,
  loading = false,
}) {
  const { t } = useTranslation();
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return (
      <Button variant="danger" aria-label={name} onClick={() => setAsking(true)}>
        {label}
      </Button>
    );
  }

  return (
    <span
      className="inline-flex flex-wrap items-center gap-x-4 gap-y-1 text-small"
      role="group"
      aria-label={question}
    >
      <span>{question}</span>
      <Button variant="danger" loading={loading} disabled={loading} onClick={onConfirm}>
        {confirmLabel}
      </Button>
      <Button variant="link" disabled={loading} onClick={() => setAsking(false)}>
        {t('actions.keep')}
      </Button>
    </span>
  );
}

export default ConfirmButton;
