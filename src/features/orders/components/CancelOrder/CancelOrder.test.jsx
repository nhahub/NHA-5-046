import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { renderWithProviders } from '@/test/renderWithProviders';

import { useUpdateOrderStatusMutation } from '../../api/ordersApi';

import CancelOrder from '.';

vi.mock('../../api/ordersApi', () => ({
  useUpdateOrderStatusMutation: vi.fn(),
}));

const updateStatus = vi.fn();

beforeEach(() => {
  updateStatus.mockReset();
  useUpdateOrderStatusMutation.mockReturnValue([
    updateStatus,
    { isLoading: false, isError: false },
  ]);
});

describe('CancelOrder', () => {
  it('renders the cancel button only when order status is placed', () => {
    renderWithProviders(<CancelOrder order={{ id: 'WT-10005', status: 'placed' }} />);

    expect(screen.getByRole('button', { name: 'Cancel order' })).toBeInTheDocument();
  });

  it.each(['processing', 'shipped', 'delivered', 'cancelled', 'unknown', 'pending', ''])(
    'does not render the cancel button when order status is %s',
    (status) => {
      renderWithProviders(<CancelOrder order={{ id: 'WT-10005', status }} />);

      expect(screen.queryByRole('button', { name: 'Cancel order' })).not.toBeInTheDocument();
    },
  );

  it.each([
    ['order is null', null],
    ['order is undefined', undefined],
    ['order has no status', { id: 'WT-10005' }],
    ['order status is null', { id: 'WT-10005', status: null }],
    ['order status is undefined', { id: 'WT-10005', status: undefined }],
  ])('does not render when %s', (_, order) => {
    renderWithProviders(<CancelOrder order={order} />);

    expect(screen.queryByRole('button', { name: 'Cancel order' })).not.toBeInTheDocument();
  });

  it('triggers updateStatus when confirmed', async () => {
    renderWithProviders(<CancelOrder order={{ id: 'WT-10005', status: 'placed' }} />);

    await userEvent.click(screen.getByRole('button', { name: 'Cancel order' }));
    expect(updateStatus).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: 'Yes, cancel it' }));
    expect(updateStatus).toHaveBeenCalledWith({ id: 'WT-10005', status: 'cancelled' });
  });

  it('shows error message when cancellation fails', () => {
    useUpdateOrderStatusMutation.mockReturnValue([
      updateStatus,
      { isLoading: false, isError: true },
    ]);
    renderWithProviders(<CancelOrder order={{ id: 'WT-10005', status: 'placed' }} />);

    expect(screen.getByRole('alert')).toHaveTextContent('The order was not cancelled. Try again.');
  });
});
