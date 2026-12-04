import { render, screen, within } from '@testing-library/react';
import ProjectCard from '../src/components/ProjectCard';
import Work from '../src/components/Work';

beforeEach(() => vi.stubGlobal('matchMedia', () => ({ matches: false })));
afterEach(() => vi.unstubAllGlobals());

const base = {
  id: 'C-09', name: 'Test Co', monogram: 'TC', kind: 'client', status: 'completed', category: 'Website',
  desc: 'A website.', url: null, image: null, imageAlt: null, tone: 'orange',
};

test('without a screenshot the card falls back to the monogram', () => {
  const { container } = render(<ProjectCard project={base} />);
  expect(container.querySelector('.mark-card__mono')).toHaveTextContent('TC');
  expect(container.querySelector('img')).toBeNull();
});

test('with a screenshot the card shows it in a 16:10 frame with its alt text', () => {
  const { container } = render(<ProjectCard project={{ ...base, image: 'work/x.jpg', imageAlt: 'Home page of Test Co' }} />);
  const img = screen.getByRole('img', { name: 'Home page of Test Co' });
  expect(img.getAttribute('src')).toBe('/work/x.jpg');
  expect(img.closest('.frame--16x10')).not.toBeNull();
  expect(container.querySelector('.mark-card')).toBeNull();
});

test('a link appears only when the project has a URL, and says where it goes', () => {
  const { rerender } = render(<ProjectCard project={base} />);
  expect(screen.queryByRole('link')).toBeNull();
  rerender(<ProjectCard project={{ ...base, url: 'https://example.com/' }} />);
  const a = screen.getByRole('link', { name: /Visit site.*Test Co/ });
  expect(a).toHaveAttribute('href', 'https://example.com/');
  expect(a).toHaveAttribute('target', '_blank');
  expect(a.getAttribute('rel')).toContain('noopener');
});

test.each([
  ['client', 'Client project'], ['internal', 'In-house project'],
])('a %s project is labelled "%s"', (kind, label) => {
  render(<ProjectCard project={{ ...base, kind }} />);
  screen.getByText(label);
});

test.each([
  ['completed', 'Completed', 'tag--done'], ['in-progress', 'In progress', 'tag--progress'],
])('status %s shows the %s pill', (status, text, cls) => {
  render(<ProjectCard project={{ ...base, status }} />);
  expect(screen.getByText(text)).toHaveClass('tag', cls);
});

test('no status pill when the status is unknown', () => {
  render(<ProjectCard project={{ ...base, status: null }} />);
  expect(screen.queryByText(/Completed|In progress/)).toBeNull();
});

test('the work section lists the three projects in order', () => {
  render(<Work />);
  const section = within(document.querySelector('section#work'));
  expect(section.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['The Roast Room', 'Frame Rush Studio', 'HireSense']);
});
