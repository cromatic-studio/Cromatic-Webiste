import { render, screen } from '@testing-library/react';
import NotFound from '../src/app/not-found';

test('the 404 page says so and links home', () => {
  render(<NotFound />);
  screen.getByRole('heading', { level: 1, name: 'Page not found.' });
  expect(screen.getByRole('link', { name: /Back to home/ })).toHaveAttribute('href', '/');
});
