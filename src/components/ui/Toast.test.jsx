import { act, fireEvent, render, screen } from '@testing-library/react';

import ToastProvider from './ToastProvider';
import { useToast } from '../../hooks/useToast';

function AddButton() {
  const toast = useToast();
  return (
    <button type="button" onClick={() => toast.show({ title: 'Added to cart' })}>
      Add
    </button>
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

  act(() => vi.advanceTimersByTime(4000));
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
});

it('replaces the toast on screen instead of stacking a second one', () => {
  vi.useFakeTimers();
  function TwoButtons() {
    const toast = useToast();
    return (
      <>
        <button type="button" onClick={() => toast.show({ title: 'Item 1' })}>
          First
        </button>
        <button type="button" onClick={() => toast.show({ title: 'Item 2' })}>
          Second
        </button>
      </>
    );
  }
  render(
    <ToastProvider duration={3000}>
      <TwoButtons />
    </ToastProvider>,
  );

  fireEvent.click(screen.getByRole('button', { name: 'First' }));
  fireEvent.click(screen.getByRole('button', { name: 'Second' }));
  expect(screen.getByRole('status')).toHaveTextContent(/^Item 2$/);

  // The timers of the first toast were cleared: the second stays its full time.
  act(() => vi.advanceTimersByTime(2000));
  expect(screen.getByRole('status')).toHaveTextContent('Item 2');
  act(() => vi.advanceTimersByTime(1000));
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
});

it('marks an error toast in the sale colour', () => {
  function ErrorButton() {
    const toast = useToast();
    return (
      <button type="button" onClick={() => toast.show({ title: 'Could not add', tone: 'error' })}>
        Add
      </button>
    );
  }
  render(
    <ToastProvider>
      <ErrorButton />
    </ToastProvider>,
  );

  fireEvent.click(screen.getByRole('button', { name: 'Add' }));
  const status = screen.getByRole('status');
  expect(status).toHaveTextContent('Could not add');
  expect(status.querySelector('.bg-sale')).not.toBeNull();
});

it('throws when no ToastProvider is above it, so a missing provider is found at once', () => {
  // React and jsdom both report the expected error; keep the test output clean.
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const silence = (event) => event.preventDefault();
  window.addEventListener('error', silence);

  expect(() => render(<AddButton />)).toThrow('useToast needs a ToastProvider above it.');
  window.removeEventListener('error', silence);
});
