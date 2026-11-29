import { useTranslation } from 'react-i18next';

import { useForm } from '../../hooks/useForm';
import { validateAddress } from '../../utils/validation';
import Button from '../ui/Button';
import Checkbox from '../ui/Checkbox';
import Input from '../ui/Input';

const INITIAL_VALUES = { fullName: '', phone: '', city: '', address: '', isDefault: false };

function AddressForm({ onSave, onCancel }) {
  const { t } = useTranslation('account');
  const form = useForm({ initialValues: INITIAL_VALUES, validate: validateAddress });

  const fieldProps = (name) => ({
    id: `address-${name}`,
    label: t(`fields.${name}`),
    error: form.errorOf(name) && t(`errors.${form.errorOf(name)}`),
    ...form.field(name),
  });

  return (
    <form
      className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2"
      onSubmit={form.handleSubmit(onSave)}
      noValidate
    >
      <Input {...fieldProps('fullName')} autoComplete="name" />
      <Input {...fieldProps('phone')} type="tel" autoComplete="tel" />
      <Input {...fieldProps('city')} autoComplete="address-level1" />
      <Input {...fieldProps('address')} autoComplete="street-address" />
      <div className="md:col-span-full">
        <Checkbox
          label={t('addresses.makeDefault')}
          checked={form.values.isDefault}
          onChange={(event) => form.setValue('isDefault', event.target.checked)}
        />
      </div>
      <div className="flex gap-3 md:col-span-full">
        <Button type="submit">{t('addresses.save')}</Button>
        <Button variant="quiet" onClick={onCancel}>
          {t('common:actions.cancel')}
        </Button>
      </div>
    </form>
  );
}

export default AddressForm;
