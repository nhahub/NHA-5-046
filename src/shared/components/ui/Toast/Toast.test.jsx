import { act, fireEvent, render, screen } from '@testing-library/react';

import ToastProvider from './ToastProvider';
import { useToast } from './useToast';

function AddButton({ title = 'Added to cart', tone = 'success' }) {
  const toast = useToast();
  return (
    <button type="button" onClick={() => toast.show({ title, tone })}>
      Add
    </button>
  );
}

function TestMultiButton() {
  const toast = useToast();
  return (
    <div>
      <button type="button" onClick={() => toast.show({ title: 'Item 1' })}>
        First
      </button>
      <button type="button" onClick={() => toast.show({ title: 'Item 2' })}>
        Second
      </button>
    </div>
  );
}

afterEach(() => {
  vi.useRealTimers();
});

it('announces the message and hides it after the duration', () => {
  vi.useFakeTimers();
  render(
    <ToastProvider duration={4000}>
      <AddButton />
    </ToastProvider>,
  );

  fireEvent.click(screen.getByRole('button', { name: 'Add' }));
  expect(screen.getByRole('status')).toHaveTextContent('Added to cart');
  expect(screen.getByTestId('toast-notification')).toBeInTheDocument();

  act(() => vi.advanceTimersByTime(4000));
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
});

it('replaces the toast cleanly when multiple actions are triggered rapidly', () => {
  vi.useFakeTimers();
  render(
    <ToastProvider duration={3000}>
      <TestMultiButton />
    </ToastProvider>,
  );

  fireEvent.click(screen.getByRole('button', { name: 'First' }));
  expect(screen.getByRole('status')).toHaveTextContent('Item 1');

  // Second trigger before timeout replaces first without stacking
  fireEvent.click(screen.getByRole('button', { name: 'Second' }));
  expect(screen.getByRole('status')).toHaveTextContent('Item 2');
  expect(screen.getAllByTestId('toast-notification')).toHaveLength(1);

  act(() => vi.advanceTimersByTime(3000));
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
});

it('renders error tone notification with error indicator', () => {
  render(
    <ToastProvider duration={4000}>
      <AddButton title="Could not add" tone="error" />
    </ToastProvider>,
  );

  fireEvent.click(screen.getByRole('button', { name: 'Add' }));
  const notification = screen.getByTestId('toast-notification');
  expect(notification).toHaveTextContent('Could not add');
  expect(notification.className).toContain('error');
});

it('gracefully handles useToast outside ToastProvider without crashing', () => {
  function Standalone() {
    const toast = useToast();
    return (
      <button type="button" onClick={() => toast.show({ title: 'Test' })}>
        Safe Click
      </button>
    );
  }

  render(<Standalone />);
  expect(() => fireEvent.click(screen.getByRole('button', { name: 'Safe Click' }))).not.toThrow();
});
