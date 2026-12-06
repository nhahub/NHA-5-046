import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes, useLocation } from 'react-router-dom';

import NotFound from './NotFound';
import i18n from '../../i18n/i18n';
import { renderWithProviders } from '../../test/renderWithProviders';
import { waitForData } from '../../test/waitForData';
import api from '../../utils/api';

vi.mock('../../utils/api', () => ({ default: { get: vi.fn() } }));

const popular = [
  { id: 'asus-zenbook-14', brand: 'ASUS', name: 'Zenbook 14 OLED', price: 42999, images: [] },
];

function Location() {
  const { pathname, search } = useLocation();
  return <p data-testid="location">{pathname + search}</p>;
}

const renderNotFound = (route = '/laptops/rog-strix-g15-2021') =>
  renderWithProviders(
    <Routes>
      <Route path="*" element={<NotFound />} />
      <Route path="/search" element={<Location />} />
    </Routes>,
    { route },
  );

afterEach(() => act(() => i18n.changeLanguage('en')));

it('says which address is missing and links to the main sections and popular laptops', async () => {
  api.get.mockResolvedValue({ data: popular });
  renderNotFound();

  expect(screen.getByText('/laptops/rog-strix-g15-2021').parentElement).toHaveTextContent(
    'ERROR 404 · /laptops/rog-strix-g15-2021',
  );
  expect(
    screen.getByRole('heading', { level: 1, name: 'This page is not in our catalog.' }),
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Laptop Finder/ })).toHaveAttribute('href', '/finder');
  expect(screen.getByRole('link', { name: /Help centre/ })).toHaveAttribute('href', '/faq');

  await waitForData();
  expect(screen.getByRole('link', { name: /Zenbook 14 OLED/ })).toHaveAttribute(
    'href',
    '/products/asus-zenbook-14',
  );
  expect(api.get).toHaveBeenCalledWith('/products', {
    params: { _sort: 'reviewsCount', _order: 'desc', _limit: 3 },
  });
});

it('searches the catalog', async () => {
  const user = userEvent.setup();
  api.get.mockResolvedValue({ data: [] });
  renderNotFound();

  await user.type(screen.getByRole('searchbox', { name: 'Search laptops' }), 'zenbook');
  await user.click(screen.getByRole('button', { name: 'Search' }));

  expect(screen.getByTestId('location')).toHaveTextContent('/search?q=zenbook');
});

it('offers to try again when the popular laptops do not load', async () => {
  const user = userEvent.setup();
  api.get.mockRejectedValueOnce(new Error('down')).mockResolvedValue({ data: popular });
  renderNotFound();
  await waitForData();

  expect(screen.getByText('Popular laptops did not load.')).toBeInTheDocument();
  await user.click(screen.getByRole('button', { name: 'Try again' }));
  await waitForData();
  expect(screen.getByRole('link', { name: /Zenbook 14 OLED/ })).toBeInTheDocument();
});

it('shows the page in Arabic', async () => {
  await act(() => i18n.changeLanguage('ar'));
  api.get.mockResolvedValue({ data: [] });
  renderNotFound();

  expect(
    screen.getByRole('heading', { level: 1, name: 'هذه الصفحة غير موجودة في الكتالوج.' }),
  ).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'بحث' })).toBeInTheDocument();
});
