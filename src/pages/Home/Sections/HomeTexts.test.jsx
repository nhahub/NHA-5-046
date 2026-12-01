import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it } from 'vitest';

import HeroSection from './HeroSection';
import SectionEight from './SectionEight';
import SectionOne from './SectionOne';
import SectionSix from './SectionSix';
import i18n from '../../../i18n/i18n';
import { renderWithProviders } from '../../../test/renderWithProviders';

afterEach(() => i18n.changeLanguage('en'));

it('shows the hero numbers from the business rules', () => {
  renderWithProviders(<HeroSection />);

  expect(screen.getByText('36')).toBeInTheDocument();
  expect(screen.getByText('3')).toBeInTheDocument();
  expect(screen.getByText('20,000')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Browse Laptops/ })).toHaveAttribute('href', '/products');
});

it('names the categories with their translated names', () => {
  renderWithProviders(<SectionOne />);

  expect(screen.getByText('Gaming')).toBeInTheDocument();
  expect(screen.getByText('2-in-1')).toBeInTheDocument();
  expect(screen.queryByText('two-in-one')).not.toBeInTheDocument();
});

it('says free delivery starts at 20,000 EGP, in English and in Arabic', async () => {
  const { unmount } = renderWithProviders(<SectionSix />);
  expect(screen.getByText('Free over 20,000 EGP')).toBeInTheDocument();
  unmount();

  await i18n.changeLanguage('ar');
  renderWithProviders(<SectionSix />);
  expect(screen.getByText('مجاني فوق ٢٠٬٠٠٠ ج.م.')).toBeInTheDocument();
  expect(screen.getByText('كيف نبيع اللابتوبات')).toBeInTheDocument();
});

it('has the page h1 and two links, not buttons inside links', () => {
  renderWithProviders(<HeroSection />);

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    'Laptops, specified properly.',
  );
  expect(screen.getByRole('link', { name: /Open Laptop Finder/ })).toHaveAttribute(
    'href',
    '/finder',
  );
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

it('thanks the visitor after a valid email', async () => {
  renderWithProviders(<SectionEight />);

  await userEvent.type(screen.getByLabelText('Email address'), 'salem@example.com');
  await userEvent.click(screen.getByRole('button', { name: 'Subscribe' }));

  expect(screen.getByRole('status')).toHaveTextContent('Thanks, you are on the list.');
  expect(screen.getByLabelText('Email address')).toHaveValue('');
});
