import { screen, within } from '@testing-library/react';

import Footer from './Footer';
import authReducer from '../../redux/authSlice';
import { renderWithProviders } from '../../test/renderWithProviders';

const renderFooter = (variant) =>
  renderWithProviders(<Footer variant={variant} />, { reducer: { auth: authReducer } });

it('has the brand and the Shop, Account and Help columns in the full footer', () => {
  renderFooter('full');

  const shop = screen.getByRole('navigation', { name: 'Shop' });
  expect(within(shop).getByRole('link', { name: 'Deals' })).toHaveAttribute(
    'href',
    '/products?category=deals',
  );
  expect(screen.getByRole('navigation', { name: 'Account' })).toHaveTextContent('Sign in');
  expect(screen.getByRole('navigation', { name: 'Help' })).toHaveTextContent('Shipping & returns');
  expect(screen.getByText('Better Tech. Brighter Future.')).toBeInTheDocument();
});

it('keeps one row of links in the compact footer and Returns / Need help? in the simple one', () => {
  renderFooter('compact');
  expect(screen.getByRole('link', { name: 'Policies' })).toBeInTheDocument();

  renderFooter('simple');
  expect(screen.getByRole('link', { name: 'Need help?' })).toHaveAttribute('href', '/contact');
});
