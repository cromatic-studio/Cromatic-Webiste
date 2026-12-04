import { render, screen, within } from '@testing-library/react';
import Hero from '../src/components/Hero';
import { heroCards } from '../src/content';

beforeEach(() => vi.stubGlobal('matchMedia', () => ({ matches: false })));
afterEach(() => vi.unstubAllGlobals());

test('the hero headline is the tagline, split after "Ideas."', () => {
  render(<Hero />);
  const h1 = screen.getByRole('heading', { level: 1 });
  expect(h1).toHaveTextContent('Ideas. Identity. Impact.');
  expect(h1.querySelector('.headline__line')).toHaveTextContent(/^Ideas\.$/);
});

test('the hero shows the eyebrow, one sentence and one gradient booking button', () => {
  const { container } = render(<Hero />);
  const hero = within(container.querySelector('section#top'));
  hero.getByText('Independent digital studio · India');
  hero.getByText('A creative and technology studio that takes an idea all the way to launch.');
  const ctas = hero.getAllByRole('link', { name: /Start a project/ });
  expect(ctas).toHaveLength(1);
  expect(ctas[0]).toHaveClass('btn--gradient');
});

test('the card stack shows Cromatic\'s tagline, not client projects', () => {
  const { container } = render(<Hero />);
  const stack = container.querySelector('.hero__stack');
  expect([...stack.querySelectorAll('.mark-card__mono')].map((m) => m.textContent)).toEqual(heroCards.map((c) => c.monogram));
  expect(stack.textContent).toMatch(/01 · Strategy.*02 · Design.*03 · Engineering/);
  expect(stack.textContent).not.toMatch(/RR|FR|H\.|Roast|HireSense/);
  expect(stack).toHaveAttribute('aria-hidden', 'true');
});

test('the hero headline animates on load with CSS, not on scroll detection', () => {
  render(<Hero />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveClass('headline--load');
});
