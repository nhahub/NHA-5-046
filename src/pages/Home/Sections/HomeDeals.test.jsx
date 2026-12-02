import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import SectionFive from './SectionFive';
import cartReducer from '../../../redux/cartSlice';
import compareReducer from '../../../redux/compareSlice';
import wishlistReducer from '../../../redux/wishlistSlice';
import { renderWithProviders } from '../../../test/renderWithProviders';
import { waitForData } from '../../../test/waitForData';
import api from '../../../utils/api';

vi.mock('../../../utils/api', () => ({ default: { get: vi.fn() } }));

const reducer = { cart: cartReducer, compare: compareReducer, wishlist: wishlistReducer };
const legion = {
  id: 'lenovo-legion-5',
  brand: 'Lenovo',
  name: 'Legion 5',
  price: 42990,
  oldPrice: 48990,
  images: ['/img/legion.png'],
  stock: 4,
  specs: { cpu: 'Ryzen 7 7735H', ram: 16, storage: 1024, gpu: 'RTX 4060' },
};

beforeEach(() => {
  api.get.mockReset();
});

it('asks for four gaming laptops on sale and shows them', async () => {
  api.get.mockResolvedValue({ data: [legion] });
  renderWithProviders(<SectionFive />, { reducer });
  await waitForData();

  expect(api.get).toHaveBeenCalledWith('/products', {
    params: { tags_like: 'gaming', oldPrice_gte: 1, _limit: 4 },
  });
  expect(screen.getByRole('region', { name: 'Gaming week deals' })).toBeInTheDocument();
  expect(screen.getByText('Legion 5')).toBeInTheDocument();
});

it('says so when there are no deals', async () => {
  api.get.mockResolvedValue({ data: [] });
  renderWithProviders(<SectionFive />, { reducer });
  await waitForData();

  expect(screen.getByText('No deals right now')).toBeInTheDocument();
});

it('offers a retry when the deals do not load', async () => {
  api.get.mockRejectedValueOnce(new Error('Network Error')).mockResolvedValue({ data: [legion] });
  renderWithProviders(<SectionFive />, { reducer });
  await waitForData();

  await userEvent.click(screen.getByRole('button', { name: /try again/i }));
  await waitForData();

  expect(screen.getByText('Legion 5')).toBeInTheDocument();
});
