import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Contact from './Contact';
import i18n from '../../i18n/i18n';
import { renderWithProviders } from '../../test/renderWithProviders';

afterEach(() => act(() => i18n.changeLanguage('en')));

it('asks for the missing fields and checks the email and the order number', async () => {
  const user = userEvent.setup();
  renderWithProviders(<Contact />);

  await user.click(screen.getByRole('button', { name: 'Send message' }));
  expect(screen.getByText('Enter your name.')).toBeInTheDocument();
  expect(screen.getByText('Enter your email.')).toBeInTheDocument();
  expect(screen.getByText('Write your message.')).toBeInTheDocument();
  expect(screen.getByLabelText('Your name')).toHaveFocus();

  await user.type(screen.getByLabelText('Email'), 'marwan@');
  await user.type(screen.getByLabelText(/Order number/), '12345');
  await user.tab();
  expect(screen.getByText('Enter a valid email, like name@example.com.')).toBeInTheDocument();
  expect(screen.getByText('Order numbers start with WT-, like WT-10007.')).toBeInTheDocument();
});

it('sends the message: a toast says so and the form empties', async () => {
  const user = userEvent.setup();
  renderWithProviders(<Contact />);

  await user.type(screen.getByLabelText('Your name'), 'Marwan Tarek');
  await user.type(screen.getByLabelText('Email'), 'marwan@worktech.com');
  await user.selectOptions(screen.getByLabelText('Topic'), 'order');
  await user.type(screen.getByLabelText(/Order number/), 'WT-10007');
  await user.type(screen.getByLabelText('Message'), 'Where is my order?');
  await user.click(screen.getByRole('button', { name: 'Send message' }));

  expect(screen.getByRole('status')).toHaveTextContent(
    'Message sent. We will reply within one working day.',
  );
  expect(screen.getByLabelText('Your name')).toHaveValue('');
  expect(screen.getByLabelText('Topic')).toHaveValue('beforeBuying');
});

it('shows the page in Arabic, the map labels too', async () => {
  await act(() => i18n.changeLanguage('ar'));
  renderWithProviders(<Contact />);

  expect(
    screen.getByRole('heading', { level: 1, name: 'تحدث مع أحد ممثلينا' }),
  ).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'إرسال الرسالة' })).toBeInTheDocument();
  expect(screen.getByRole('option', { name: 'الاسترجاع أو استرداد المبلغ' })).toBeInTheDocument();
  expect(screen.getByTitle('نقطة الاستلام على الخريطة')).toHaveAttribute(
    'src',
    expect.stringContaining('!1sar!'),
  );
});
