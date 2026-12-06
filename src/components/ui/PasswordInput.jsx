import { forwardRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { controlClasses } from './controlClasses';
import Field from './Field';
import { describedBy } from '../../utils/describedBy';

/** Labelled password field with a Show / Hide button. Same props as Input, plus Field's action. */
const PasswordInput = forwardRef(function PasswordInput(
  { id, label, hint, error, action, size = 'md', className, ...rest },
  ref,
) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  return (
    <Field id={id} label={label} hint={hint} error={error} action={action} className={className}>
      <div className="relative">
        <input
          ref={ref}
          id={id}
          type={visible ? 'text' : 'password'}
          className={`${controlClasses(size)} pe-18`}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, { hint, error })}
          {...rest}
        />
        <button
          type="button"
          className="absolute inset-y-0 end-0 cursor-pointer border-0 bg-transparent px-3 text-small font-semibold text-blue"
          aria-label={t(visible ? 'password.hideLabel' : 'password.showLabel')}
          onClick={() => setVisible((current) => !current)}
        >
          {t(visible ? 'password.hide' : 'password.show')}
        </button>
      </div>
    </Field>
  );
});

export default PasswordInput;
