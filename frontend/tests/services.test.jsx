import { render, screen, within } from '@testing-library/react';
import Services from '../src/components/Services';
import ServiceIcon from '../src/components/ServiceIcon';
import { TONES } from '../src/components/tones';
import { contrastRatio } from '../src/lib/contrast';
import { tokenHex } from './helpers';

beforeEach(() => vi.stubGlobal('matchMedia', () => ({ matches: false })));
afterEach(() => vi.unstubAllGlobals());

test('six service panels, each with three tags', () => {
  render(<Services />);
  const panels = screen.getAllByRole('article');
  expect(panels.map((p) => within(p).getByRole('heading', { level: 3 }).textContent)).toEqual([
    'Software development', 'AI & automation', 'Digital marketing',
    'Branding & design', 'Video & creative', 'Packaging & communication',
  ]);
  panels.forEach((p) => expect(p.querySelectorAll('.service__tags li')).toHaveLength(3));
});

test('each panel takes its fill and text colour from its tone', () => {
  render(<Services />);
  const marketing = screen.getByRole('heading', { name: 'Digital marketing' }).closest('article');
  expect(marketing.style.getPropertyValue('--panel-bg')).toBe('var(--orange)');
  expect(marketing.style.getPropertyValue('--panel-fg')).toBe('var(--ink)');
});

test.each(Object.entries(TONES))('%s panels keep body text at 4.5:1 or better', (_, { bg, fg }) => {
  expect(contrastRatio(tokenHex(fg), tokenHex(bg))).toBeGreaterThanOrEqual(4.5);
});

test.each(['window', 'nodes', 'bars', 'pen', 'play', 'cube'])('the %s icon is a 7-unit outline on a 400 grid that draws in', (name) => {
  const { container } = render(<ServiceIcon name={name} />);
  const svg = container.querySelector('svg');
  expect(svg).toHaveAttribute('viewBox', '0 0 400 400');
  expect(svg).toHaveAttribute('stroke-width', '7');
  expect(svg.querySelectorAll('.draw').length).toBeGreaterThan(0);
  expect(svg.querySelectorAll('.icon-accent')).toHaveLength(1);
});
