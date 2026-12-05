import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import { applyPromo, removePromo, selectPromoCode } from '../../redux/cartSlice';
import { calcPromo } from '../../utils/cartTotals';
import Button from '../ui/Button';
import Input from '../ui/Input';

/** The promo code field, or the applied code with its remove button. */
function PromoCode({ subtotal }) {
  const { t } = useTranslation('cart');
  const dispatch = useDispatch();
  const applied = useSelector(selectPromoCode);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const promo = calcPromo(code, subtotal);
    if (!promo) {
      setError(t('promo.invalid'));
      return;
    }
    dispatch(applyPromo(promo.code));
    setCode('');
  };

  if (applied) {
    return (
      <div className="flex items-center justify-between gap-2 text-small text-success">
        <span>{t('promo.applied', { code: applied })}</span>
        <Button variant="danger" onClick={() => dispatch(removePromo())}>
          {t('common:actions.remove')}
        </Button>
      </div>
    );
  }

  return (
    <form className="grid grid-cols-[minmax(0,1fr)_auto] gap-2" onSubmit={handleSubmit} noValidate>
      <Input
        id="promo-code"
        label={t('promo.label')}
        placeholder={t('promo.placeholder')}
        value={code}
        error={error}
        onChange={(event) => {
          setCode(event.target.value);
          setError('');
        }}
      />
      {/* Lines the button up with the field, under the label: 46px high (! wins over the size class). */}
      <Button
        type="submit"
        variant="outline"
        className="mt-[calc(var(--text-small)*var(--leading-body)+6px)] h-11.5!"
      >
        {t('promo.apply')}
      </Button>
    </form>
  );
}

export default PromoCode;
