import { render, screen } from '@testing-library/react';
import Nav from '../src/components/Nav';

test('the logo is the reversed version and links home', () => {
  render(<Nav />);
  const logo = screen.getByRole('img', { name: 'Cromatic' });
  expect(logo.getAttribute('src')).toContain('/brand/logo-reversed.png');
  expect(logo.closest('a')).toHaveAttribute('href', '/');
});

test('section links point at their own pages', () => {
  render(<Nav />);
  expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services');
  expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/work');
  expect(screen.getByRole('link', { name: 'Reels' })).toHaveAttribute('href', '/reels');
  expect(screen.getByRole('link', { name: 'FAQ' })).toHaveAttribute('href', '/faq');
});

test('the nav call to action is the solid ivory booking button', () => {
  render(<Nav />);
  const cta = screen.getByRole('link', { name: /Start a project/ });
  expect(cta).toHaveClass('btn--ivory');
  expect(cta).not.toHaveClass('btn--gradient');
  expect(cta).toHaveAttribute('data-cal-link', 'cromatic/discovery-call');
});
