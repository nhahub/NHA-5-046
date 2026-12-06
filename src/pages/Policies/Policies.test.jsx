import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useLocation } from 'react-router-dom';

import Policies from './Policies';
import i18n from '../../i18n/i18n';
import { renderWithProviders } from '../../test/renderWithProviders';

function Location() {
  const { search } = useLocation();
  return <p data-testid="location">{search}</p>;
}

const renderPolicies = (route = '/policies') =>
  renderWithProviders(
    <>
      <Policies />
      <Location />
    </>,
    { route },
  );

afterEach(() => act(() => i18n.changeLanguage('en')));

it('shows the delivery zones with the store fees', () => {
  renderPolicies();

  expect(screen.getByRole('tab', { name: 'Shipping', selected: true })).toBeInTheDocument();
  expect(screen.getByRole('columnheader', { name: 'FEE UNDER 20,000 EGP' })).toBeInTheDocument();
  expect(
    screen.getByRole('row', { name: /Cairo & Giza 2–4 days 150 EGP Next day/ }),
  ).toBeInTheDocument();
  expect(
    screen.getByText('Standard delivery is free everywhere for orders of 20,000 EGP or more.'),
  ).toBeInTheDocument();
});

it('opens a tab from the address and keeps the chosen tab in it', async () => {
  const user = userEvent.setup();
  renderPolicies('/policies?tab=returns');
  expect(screen.getByRole('heading', { name: 'Return window & conditions' })).toBeInTheDocument();

  await user.click(screen.getByRole('tab', { name: 'Warranty' }));

  expect(screen.getByRole('heading', { name: 'What is covered' })).toBeInTheDocument();
  expect(screen.getByTestId('location')).toHaveTextContent('?tab=warranty');
});

it('shows the page in Arabic', async () => {
  await act(() => i18n.changeLanguage('ar'));
  renderPolicies();

  expect(
    screen.getByRole('heading', { level: 1, name: 'الشحن والاسترجاع والضمان' }),
  ).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: 'الضمان' })).toBeInTheDocument();
});
