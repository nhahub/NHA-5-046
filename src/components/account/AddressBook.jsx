import { nanoid } from '@reduxjs/toolkit';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';

import AccountSection from './AccountSection';
import AddressForm from './AddressForm';
import { updateProfile } from '../../redux/authSlice';
import { addAddress, removeAddress, setDefaultAddress } from '../../utils/addresses';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import ConfirmButton from '../ui/ConfirmButton';

function AddressCard({ address, onMakeDefault, onRemove }) {
  const { t } = useTranslation('account');

  return (
    <li
      className={`flex min-h-40 flex-col gap-1 rounded-lg border p-4 text-ui text-text-body ${address.isDefault ? 'border-ink' : 'border-line'}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold text-ink">{address.fullName}</span>
        {address.isDefault && <Badge>{t('addresses.default')}</Badge>}
      </div>
      {[address.phone, address.address, address.city].map((line) => (
        <span key={line}>
          <bdi>{line}</bdi>
        </span>
      ))}

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 text-small">
        {!address.isDefault && (
          <Button variant="link" onClick={onMakeDefault}>
            {t('addresses.makeDefault')}
          </Button>
        )}
        <ConfirmButton
          label={t('common:actions.remove')}
          name={t('addresses.remove', { address: address.address })}
          question={t('addresses.confirmRemove')}
          onConfirm={onRemove}
        />
      </div>
    </li>
  );
}

/** Saved addresses of the user: add, remove and choose the default. */
function AddressBook({ addresses }) {
  const { t } = useTranslation('account');
  const dispatch = useDispatch();
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState('');

  const save = (nextAddresses, messageKey) => {
    dispatch(updateProfile({ addresses: nextAddresses }));
    setMessage(t(messageKey));
  };

  const handleAdd = (values) => {
    save(addAddress(addresses, { ...values, id: nanoid() }), 'addresses.added');
    setAdding(false);
  };

  return (
    <AccountSection title={t('addresses.title')} message={message}>
      <ul className="m-0 grid list-none grid-cols-[minmax(0,1fr)] gap-4 p-0 md:grid-cols-2 xl:grid-cols-3">
        {addresses.map((address) => (
          <AddressCard
            key={address.id}
            address={address}
            onMakeDefault={() =>
              save(setDefaultAddress(addresses, address.id), 'addresses.defaultChanged')
            }
            onRemove={() => save(removeAddress(addresses, address.id), 'addresses.removed')}
          />
        ))}
        {!adding && (
          <li>
            <button
              type="button"
              className="size-full min-h-40 cursor-pointer rounded-lg border border-dashed border-line-strong bg-transparent text-ui font-semibold text-ink hover:border-ink"
              onClick={() => setAdding(true)}
            >
              {t('addresses.add')}
            </button>
          </li>
        )}
      </ul>
      {adding && <AddressForm onSave={handleAdd} onCancel={() => setAdding(false)} />}
    </AccountSection>
  );
}

export default AddressBook;
