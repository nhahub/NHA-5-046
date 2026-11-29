import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import AccountLayout from '../../components/account/AccountLayout';
import AddressBook from '../../components/account/AddressBook';
import NotificationSettings from '../../components/account/NotificationSettings';
import ProfileForm from '../../components/account/ProfileForm';
import { selectCurrentUser } from '../../redux/authSlice';

function Account() {
  const { t } = useTranslation('account');
  const user = useSelector(selectCurrentUser);

  return (
    <AccountLayout title={t('page.greeting', { name: user.fullName.split(' ')[0] })}>
      <ProfileForm user={user} />
      <AddressBook addresses={user.addresses} />
      <NotificationSettings notifications={user.notifications} />
    </AccountLayout>
  );
}

export default Account;
