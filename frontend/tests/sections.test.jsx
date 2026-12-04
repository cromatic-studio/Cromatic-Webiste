import { render, screen, within } from '@testing-library/react';
import Intro from '../src/components/Intro';
import Tools from '../src/components/Tools';
import Faq from '../src/components/Faq';
import Close from '../src/components/Close';
import Services from '../src/components/Services';

beforeEach(() => vi.stubGlobal('matchMedia', () => ({ matches: false })));
afterEach(() => vi.unstubAllGlobals());

test('the studio intro states who Cromatic is, with three pillars', () => {
  render(<Intro />);
  const s = within(document.querySelector('section#studio'));
  s.getByRole('heading', { level: 2, name: 'Not just presence. Progress.' });
  expect(s.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['Strategy', 'Design', 'Engineering']);
  s.getByText(/creative and technology studio in India/);
});

test("each service panel has a What's included list of its deliverables", () => {
  render(<Services />);
  const panel = screen.getByRole('heading', { name: 'Software development' }).closest('article');
  const details = panel.querySelector('details');
  expect(within(details).getByText("What's included").tagName).toBe('SUMMARY');
  expect(within(details).getAllByRole('listitem').map((li) => li.textContent)).toEqual([
    'Marketing websites', 'Web apps and dashboards', 'SaaS products', 'APIs and backends',
  ]);
});

test('tools are shown as text pills in four groups', () => {
  render(<Tools />);
  const s = within(document.querySelector('section#tools'));
  expect(s.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['Build', 'Design', 'Motion', 'AI']);
  s.getByText('Next.js');
  s.getByText('Blender');
});

test('the FAQ is five native disclosure questions', () => {
  render(<Faq />);
  const s = document.querySelector('section#faq');
  const items = s.querySelectorAll('details');
  expect(items).toHaveLength(5);
  expect(items[0].querySelector('summary')).toHaveTextContent('How does a project start?');
  within(s).getByText(/short call/);
});

test('with no contact details the close shows no contact list', () => {
  render(<Close contact={{ email: '', phone: '', instagram: '', linkedin: '' }} />);
  expect(document.querySelector('.close__contact')).toBeNull();
});

test('supplied contact details become working links', () => {
  render(<Close contact={{ email: 'hello@example.com', phone: '+91 90000 00000', instagram: 'https://instagram.com/x', linkedin: '' }} />);
  const list = within(document.querySelector('.close__contact'));
  expect(list.getByRole('link', { name: /hello@example.com/ })).toHaveAttribute('href', 'mailto:hello@example.com');
  expect(list.getByRole('link', { name: /\+91 90000 00000/ })).toHaveAttribute('href', 'tel:+919000000000');
  expect(list.getByRole('link', { name: /Instagram/ })).toHaveAttribute('href', 'https://instagram.com/x');
  expect(list.queryByRole('link', { name: /LinkedIn/ })).toBeNull();
});

test('the footer shows the current year rather than a typed-in one', async () => {
  const { copy } = await import('../src/content');
  expect(copy.closeFooter).not.toMatch(/\d{4}/);
  render(<Close contact={{ email: '', phone: '', instagram: '', linkedin: '' }} />);
  expect(document.querySelector('.close__footer').textContent).toContain(`© ${new Date().getFullYear()} `);
});
