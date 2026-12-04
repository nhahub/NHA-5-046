import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import HeroSection from './HeroSection';
import SectionEight from './SectionEight';
import SectionFour from './SectionFour';
import SectionOne from './SectionOne';
import SectionSix from './SectionSix';
import SectionThree from './SectionThree';
import { GAMING_WEEK_END } from '../../../constants/offers';
import i18n from '../../../i18n/i18n';
import { renderWithProviders } from '../../../test/renderWithProviders';

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(
    new Date(new Date(GAMING_WEEK_END).getTime() - (2 * DAY + 14 * HOUR + 32 * MINUTE)),
  );
});

afterEach(() => {
  vi.useRealTimers();
  i18n.changeLanguage('en');
});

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

it('opens the Finder from the teaser, from its link and from every answer', () => {
  renderWithProviders(<SectionThree />);

  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Four questions.');
  expect(screen.getByRole('link', { name: /Start the Finder/ })).toHaveAttribute('href', '/finder');
  const answers = screen.getAllByRole('listitem');
  expect(answers).toHaveLength(6);
  expect(screen.getByRole('link', { name: /Design & video/ })).toHaveAttribute('href', '/finder');
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

it('shows the Finder teaser in Arabic with Arabic numerals', async () => {
  await i18n.changeLanguage('ar');
  renderWithProviders(<SectionThree />);

  expect(screen.getByText('السؤال ١ / ٤')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /ابدأ مساعد الاختيار/ })).toBeInTheDocument();
});

it('links the Gaming week banner to the deals and shows the time left', async () => {
  const { unmount } = renderWithProviders(<SectionFour />);
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
    'Up to 20% off selected RTX laptops',
  );
  expect(screen.getByText('02')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /See the deals/ })).toHaveAttribute(
    'href',
    '/products?category=deals',
  );
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
  unmount();

  await i18n.changeLanguage('ar');
  renderWithProviders(<SectionFour />);
  expect(screen.getByText('٠٢')).toBeInTheDocument();
  expect(screen.getByText('يوم')).toBeInTheDocument();
});
it('shows all three countdown values', () => {
  renderWithProviders(<SectionFour />);

  expect(screen.getByText('02')).toBeInTheDocument();
  expect(screen.getByText('14')).toBeInTheDocument();
  expect(screen.getByText('32')).toBeInTheDocument();
});

it('renders nothing once the promotion has ended', () => {
  vi.setSystemTime(new Date(new Date(GAMING_WEEK_END).getTime() + 1000));
  renderWithProviders(<SectionFour />);

  expect(screen.queryByRole('heading', { level: 2 })).not.toBeInTheDocument();
});

it('thanks the visitor after a valid email', async () => {
  renderWithProviders(<SectionEight />);

  await userEvent.type(screen.getByLabelText('Email address'), 'salem@example.com');
  await userEvent.click(screen.getByRole('button', { name: 'Subscribe' }));

  expect(screen.getByText(/Thanks, you are on the list./)).toBeInTheDocument();
  expect(screen.getByLabelText('Email address')).toHaveValue('');
});
