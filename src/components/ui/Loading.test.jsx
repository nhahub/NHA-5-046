import { render, screen } from '@testing-library/react';

import Loading from './Loading';

it('shows the translated word with three dots', () => {
  const { container } = render(<Loading />);

  expect(screen.getByText('Loading')).toBeInTheDocument();
  expect(container.querySelectorAll('span')).toHaveLength(3);
});
