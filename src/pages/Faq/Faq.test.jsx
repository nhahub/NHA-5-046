import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Faq from './Faq';
import i18n from '../../i18n/i18n';
import { renderWithProviders } from '../../test/renderWithProviders';

afterEach(() => act(() => i18n.changeLanguage('en')));

it('opens an answer with the store rules in it', async () => {
  const user = userEvent.setup();
  renderWithProviders(<Faq />);

  expect(screen.getByText('12 QUESTIONS')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: /Do you deliver outside Cairo\?/ }));

  expect(
    screen.getByText(/Delivery is free for orders of 20,000 EGP or more, otherwise 150 EGP\./),
  ).toBeVisible();
});

it('filters by topic and by search, and clears a search that finds nothing', async () => {
  const user = userEvent.setup();
  renderWithProviders(<Faq />);

  await user.click(screen.getByRole('button', { name: /^Returns/ }));
  expect(screen.getByText('2 QUESTIONS')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Can I return a laptop\?/ })).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: /^All topics/ }));
  await user.type(screen.getByRole('searchbox', { name: 'Search the questions' }), 'installments');
  expect(screen.getByRole('button', { name: /How do installments work\?/ })).toBeInTheDocument();

  await user.type(screen.getByRole('searchbox'), 'xyz');
  expect(screen.getByText('No question matches “installmentsxyz”')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Clear search' }));
  expect(screen.getByText('12 QUESTIONS')).toBeInTheDocument();
});

it('shows the page in Arabic', async () => {
  await act(() => i18n.changeLanguage('ar'));
  renderWithProviders(<Faq />);

  expect(
    screen.getByRole('heading', { level: 1, name: 'كيف يمكننا مساعدتك؟' }),
  ).toBeInTheDocument();
  expect(screen.getByText('12 سؤالًا')).toBeInTheDocument();
});
