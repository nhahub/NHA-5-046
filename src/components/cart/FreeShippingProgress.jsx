import { useTranslation } from 'react-i18next';

import { FREE_SHIPPING_THRESHOLD } from '../../constants/commerce';
import { formatPrice } from '../../utils/formatPrice';

/** How far the cart is from free delivery. */
function FreeShippingProgress({ subtotal }) {
  const { t, i18n } = useTranslation('cart');
  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0);

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-line p-5 text-ui">
      <p className={remaining === 0 ? 'font-semibold text-success' : undefined}>
        {remaining > 0
          ? t('shipping.remaining', { amount: formatPrice(remaining, i18n.language) })
          : t('shipping.unlocked')}
      </p>
      <progress
        className="h-2 w-full appearance-none overflow-hidden rounded-full border-0 bg-line [&::-moz-progress-bar]:bg-blue [&::-webkit-progress-bar]:bg-line [&::-webkit-progress-value]:bg-blue"
        max={FREE_SHIPPING_THRESHOLD}
        value={FREE_SHIPPING_THRESHOLD - remaining}
        aria-label={t('shipping.label')}
      />
    </div>
  );
}

export default FreeShippingProgress;
