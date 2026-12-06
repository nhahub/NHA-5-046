import { act, screen } from '@testing-library/react';

import About from './About';
import i18n from '../../i18n/i18n';
import { renderWithProviders } from '../../test/renderWithProviders';

afterEach(() => act(() => i18n.changeLanguage('en')));

it('shows the project, the team and the links to the Finder and the laptops', () => {
  renderWithProviders(<About />);

  expect(
    screen.getByRole('heading', { level: 1, name: 'A laptop store built by six engineers.' }),
  ).toBeInTheDocument();
  expect(screen.getByText('Zein El-Din Amr El-Sayed Ahmed')).toBeInTheDocument();
  expect(screen.getByText('4 DEC · NOW')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Try the Finder' })).toHaveAttribute('href', '/finder');
  expect(screen.getByRole('link', { name: 'Browse laptops' })).toHaveAttribute('href', '/products');
});

it('shows the page in Arabic', async () => {
  await act(() => i18n.changeLanguage('ar'));
  renderWithProviders(<About />);

  expect(
    screen.getByRole('heading', { level: 1, name: 'متجر لابتوب بناه ستة مهندسين.' }),
  ).toBeInTheDocument();
  expect(screen.getByText('سالم صالح')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'جرّب مساعد الاختيار' })).toBeInTheDocument();
});
