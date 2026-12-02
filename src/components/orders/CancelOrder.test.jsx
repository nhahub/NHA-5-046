import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import CancelOrder from './CancelOrder';
import { renderWithProviders } from '../../test/renderWithProviders';
import api from '../../utils/api';

vi.mock('../../utils/api', () => ({ default: { patch: vi.fn() } }));

const placed = { id: 'WT-10005', status: 'placed' };

beforeEach(() => {
  api.patch.mockReset();
});

it('offers to cancel a placed order', () => {
  renderWithProviders(<CancelOrder order={placed} onCancelled={vi.fn()} />);

  expect(screen.getByRole('button', { name: 'Cancel order' })).toBeInTheDocument();
});

it.each(['processing', 'shipped', 'delivered', 'cancelled', 'unknown', ''])(
  'shows nothing for a "%s" order',
  (status) => {
    renderWithProviders(<CancelOrder order={{ ...placed, status }} onCancelled={vi.fn()} />);

    expect(screen.queryByRole('button', { name: 'Cancel order' })).not.toBeInTheDocument();
  },
);

it.each([
  ['no order', null],
  ['an undefined order', undefined],
  ['an order without a status', { id: 'WT-10005' }],
])('shows nothing for %s', (_, order) => {
  renderWithProviders(<CancelOrder order={order} onCancelled={vi.fn()} />);

  expect(screen.queryByRole('button', { name: 'Cancel order' })).not.toBeInTheDocument();
});

it('cancels only after it asks, and hands back the updated order', async () => {
  const cancelled = { ...placed, status: 'cancelled' };
  api.patch.mockResolvedValue({ data: cancelled });
  const onCancelled = vi.fn();
  renderWithProviders(<CancelOrder order={placed} onCancelled={onCancelled} />);

  await userEvent.click(screen.getByRole('button', { name: 'Cancel order' }));
  expect(api.patch).not.toHaveBeenCalled();

  await userEvent.click(screen.getByRole('button', { name: 'Yes, cancel it' }));
  expect(api.patch).toHaveBeenCalledWith('/orders/WT-10005', { status: 'cancelled' });
  expect(onCancelled).toHaveBeenCalledWith(cancelled);
});

it('says when cancelling failed', async () => {
  api.patch.mockRejectedValue(new Error('Network Error'));
  renderWithProviders(<CancelOrder order={placed} onCancelled={vi.fn()} />);

  await userEvent.click(screen.getByRole('button', { name: 'Cancel order' }));
  await userEvent.click(screen.getByRole('button', { name: 'Yes, cancel it' }));

  expect(screen.getByRole('alert')).toHaveTextContent('The order was not cancelled. Try again.');
});
