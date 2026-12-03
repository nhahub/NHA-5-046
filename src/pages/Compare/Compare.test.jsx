import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Compare from './Compare';
import cartReducer from '../../redux/cartSlice';
import compareReducer from '../../redux/compareSlice';
import { renderWithProviders } from '../../test/renderWithProviders';
import { waitForData } from '../../test/waitForData';
import api from '../../utils/api';

vi.mock('../../utils/api', () => ({ default: { get: vi.fn() } }));

const laptop = (id, name, price, ram) => ({
  id,
  name,
  brand: 'ASUS',
  price,
  stock: 5,
  valueScore: 86,
  images: [],
  options: { warranty: [{ label: '1 year', delta: 0 }] },
  specs: {
    cpu: 'Intel Core Ultra 7',
    cores: 16,
    threads: 16,
    gpu: 'Intel Arc',
    ram,
    storage: 1024,
  },
});

async function renderCompare(ids = ['b', 'a']) {
  api.get.mockResolvedValue({
    data: [laptop('a', 'Zenbook 14', 42999, 16), laptop('b', 'Vivobook 15', 39899, 8)],
  });
  const view = renderWithProviders(<Compare />, {
    reducer: { compare: compareReducer, cart: cartReducer },
    preloadedState: { compare: { items: ids } },
  });
  await waitForData();
  return view;
}

it('shows the laptops in the order they were added, with the stronger values marked', async () => {
  await renderCompare();

  expect(api.get).toHaveBeenCalledWith('/products', { params: { id: ['b', 'a'] } });
  const names = screen.getAllByRole('columnheader').slice(1);
  expect(names.map((cell) => within(cell).getByRole('link').textContent)).toEqual([
    'Vivobook 15',
    'Zenbook 14',
  ]);
  expect(screen.getByText('2 of 3 slots · 19 rows')).toBeInTheDocument();

  const memory = screen.getByRole('row', { name: /Memory/ });
  expect(within(memory).getByText('16 GB').closest('td')).toHaveClass('font-semibold');
  expect(within(memory).getByText('8 GB').closest('td')).not.toHaveClass('font-semibold');
});

it('hides the rows that are the same with "Show differences only"', async () => {
  const user = userEvent.setup();
  await renderCompare();

  expect(screen.getByRole('row', { name: /Processor/ })).toBeInTheDocument();
  await user.click(screen.getByRole('switch', { name: 'Show differences only' }));

  expect(screen.queryByRole('row', { name: /Processor/ })).not.toBeInTheDocument();
  expect(screen.getByRole('row', { name: /Memory/ })).toBeInTheDocument();
});

it('removes a laptop and adds one to the cart', async () => {
  const user = userEvent.setup();
  const { store } = await renderCompare();

  await user.click(screen.getAllByRole('button', { name: 'Add to cart' })[1]);
  expect(store.getState().cart.items[0].productId).toBe('a');

  await user.click(screen.getByRole('button', { name: 'Remove Vivobook 15' }));
  expect(store.getState().compare.items).toEqual(['a']);
  expect(screen.queryByText('Vivobook 15')).not.toBeInTheDocument();
});

it('explains how to add laptops when there are none', () => {
  renderWithProviders(<Compare />, {
    reducer: { compare: compareReducer, cart: cartReducer },
    preloadedState: { compare: { items: [] } },
  });

  expect(screen.getByText('No laptops to compare yet')).toBeInTheDocument();
  expect(api.get).not.toHaveBeenCalled();
});
