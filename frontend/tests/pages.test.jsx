import { render, screen } from '@testing-library/react';
import ServicesPage, { metadata as services } from '../src/app/services/page';
import WorkPage, { metadata as work } from '../src/app/work/page';
import ReelsPage, { metadata as reels } from '../src/app/reels/page';
import FaqPage, { metadata as faq } from '../src/app/faq/page';

beforeEach(() => vi.stubGlobal('matchMedia', () => ({ matches: false })));
afterEach(() => vi.unstubAllGlobals());

test.each([
  ['services', ServicesPage, services, 'One studio. Six crafts.', '/services'],
  ['work', WorkPage, work, 'Selected work.', '/work'],
  ['reels', ReelsPage, reels, 'Made to be watched.', '/reels'],
  ['faq', FaqPage, faq, 'Good to know.', '/faq'],
])('the %s page has one h1, the nav, a booking close and its own canonical', (id, Component, meta, h1, path) => {
  const { container } = render(<Component />);
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(h1);
  expect(container.querySelector(`section#${id}`)).not.toBeNull();
  screen.getByRole('navigation', { name: 'Main' });
  expect(container.querySelector('section#close')).not.toBeNull();
  expect(meta.alternates.canonical).toBe(path);
});
