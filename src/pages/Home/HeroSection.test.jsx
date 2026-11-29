import { render, screen } from '@testing-library/react';

import HeroSection from './HeroSection';

it('shows the hero title and the intro from the home texts', () => {
  render(<HeroSection />);

  expect(screen.getByText('Laptops, specified properly.')).toBeInTheDocument();
  expect(screen.getByText(/Every listing shows the full spec sheet/)).toBeInTheDocument();
});
