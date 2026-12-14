import { render, screen, within } from '@testing-library/react';
import Home from '../src/app/page';

beforeEach(() => vi.stubGlobal('matchMedia', () => ({ matches: false })));
afterEach(() => vi.unstubAllGlobals());

test('sections run in the designed order', () => {
  const { container } = render(<Home />);
  expect([...container.querySelectorAll('section')].map((s) => s.id)).toEqual(['top', 'studio', 'services', 'work', 'reels', 'tools', 'process', 'faq', 'close']);
});

test('two gradient buttons on the page (hero and close), every booking link wired to cal.id', () => {
  const { container } = render(<Home />);
  expect(container.querySelectorAll('.btn--gradient')).toHaveLength(2);
  const ctas = screen.getAllByRole('link', { name: /Start a project/ });
  expect(ctas).toHaveLength(3);
  ctas.forEach((a) => expect(a).toHaveAttribute('data-cal-link', 'cromatic/discovery-call'));
});

test('the process runs Discover, Design, Build, Launch', () => {
  render(<Home />);
  const process = within(document.querySelector('section#process'));
  expect(process.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['Discover', 'Design', 'Build', 'Launch']);
  process.getByRole('heading', { level: 2, name: 'One team. Idea to impact.' });
});

test('the close shows the primary logo and the closing line above the button', () => {
  render(<Home />);
  const close = within(document.querySelector('section#close'));
  expect(close.getByRole('img', { name: 'Cromatic' }).getAttribute('src')).toContain('/brand/logo-primary.png');
  close.getByRole('heading', { name: "Built for what's next." });
  close.getByRole('link', { name: /Start a project/ });
});
