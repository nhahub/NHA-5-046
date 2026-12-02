import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import CompareBar from './CompareBar';
import compareReducer from '../../redux/compareSlice';
import { renderWithProviders } from '../../test/renderWithProviders';
import { waitForData } from '../../test/waitForData';
import api from '../../utils/api';

vi.mock('../../utils/api', () => ({ default: { get: vi.fn() } }));

async function renderBar(items) {
  const view = renderWithProviders(<CompareBar />, {
    reducer: { compare: compareReducer },
    preloadedState: { compare: { items } },
  });
  await waitForData();
  return view;
}

describe('CompareBar', () => {
  beforeEach(() => {
    api.get.mockReset();
    api.get.mockResolvedValue({
      data: [
        { id: 'asus-zenbook-14', name: 'Zenbook 14 OLED', images: [] },
        { id: 'lenovo-loq-15irx9', name: 'Lenovo LOQ 15IRX9', images: [] },
      ],
    });
  });

  it('does not render when no laptops are selected', async () => {
    await renderBar([]);

    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
    expect(api.get).not.toHaveBeenCalled();
  });

  it('disables Compare now until 2 laptops are selected and enables link at 2+', async () => {
    const { unmount } = await renderBar(['asus-zenbook-14']);

    expect(screen.getByRole('button', { name: 'Compare now →' })).toBeDisabled();
    unmount();

    await renderBar(['asus-zenbook-14', 'lenovo-loq-15irx9']);

    expect(screen.getByRole('link', { name: 'Compare now →' })).toHaveAttribute('href', '/compare');
  });

  it('removes a single laptop or clears all laptops', async () => {
    await renderBar(['asus-zenbook-14', 'lenovo-loq-15irx9']);

    await userEvent.click(screen.getByRole('button', { name: 'Remove Zenbook 14 OLED' }));
    expect(screen.queryByText('Zenbook 14 OLED')).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
  });
});
