import { render, act } from '@testing-library/react';
import Headline from '../src/components/Headline';
import Section from '../src/components/Section';
import Reveal from '../src/components/Reveal';

let observers;
class FakeIO {
  constructor(cb) { this.cb = cb; this.disconnect = vi.fn(); observers.push(this); }
  observe(el) { this.el = el; }
  fire(isIntersecting) { act(() => this.cb([{ isIntersecting, target: this.el }])); }
}
beforeEach(() => {
  observers = [];
  vi.stubGlobal('IntersectionObserver', FakeIO);
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
});
afterEach(() => vi.unstubAllGlobals());

test('a reveal group stays hidden until it scrolls into view, then stays shown', () => {
  const { container } = render(<Reveal>x</Reveal>);
  const el = container.firstChild;
  expect(el).not.toHaveAttribute('data-in');
  observers[0].fire(false);
  expect(el).not.toHaveAttribute('data-in');
  observers[0].fire(true);
  expect(el).toHaveAttribute('data-in', 'true');
  expect(observers[0].disconnect).toHaveBeenCalled();
});

test('without IntersectionObserver, content is shown at once', () => {
  vi.stubGlobal('IntersectionObserver', undefined);
  const { container } = render(<Reveal>x</Reveal>);
  expect(container.firstChild).toHaveAttribute('data-in', 'true');
});

test('Headline puts each line in its own staggered mask and reads as one sentence', () => {
  const { container, getByRole } = render(<Headline as="h1" lines={['Ideas.', 'Identity. Impact.']} accentFrom={1} />);
  expect(getByRole('heading', { level: 1 })).toHaveTextContent('Ideas. Identity. Impact.');
  const texts = container.querySelectorAll('.headline__text');
  expect([...texts].map((t) => t.style.getPropertyValue('--i'))).toEqual(['0', '1']);
  expect(texts[1].closest('.headline__line')).toHaveClass('headline__line--accent');
  expect(texts[0].closest('.headline__line')).not.toHaveClass('headline__line--accent');
});

test('a section with a wipe starts clipped and reveals on entry', () => {
  const { container } = render(<Section id="process" tone="violet" wipe="edge">x</Section>);
  const s = container.querySelector('section#process');
  expect(s).toHaveClass('section--violet', 'wipe--edge');
  expect(s).toHaveAttribute('data-reveal', 'wipe');
  observers[0].fire(true);
  expect(s).toHaveAttribute('data-in', 'true');
});

test('a section without a wipe is never hidden', () => {
  const { container } = render(<Section id="work" tone="ink" wipe="none">x</Section>);
  expect(container.querySelector('section')).not.toHaveAttribute('data-reveal');
});

test('a section with an atmosphere wraps its content in it', () => {
  const { container } = render(<Section id="top" tone="ink" atmosphere={{ reactive: false }}>x</Section>);
  expect(container.querySelector('section .atmo.atmo--ink')).not.toBeNull();
});

test('a multi-line headline keeps a space between lines in its accessible name', () => {
  const { getByRole } = render(<Headline lines={['One team.', 'Idea to impact.']} />);
  getByRole('heading', { name: 'One team. Idea to impact.' });
});

test('the first reveal marks the page as hydrated so content is never left hidden', () => {
  document.documentElement.classList.remove('hydrated');
  render(<Reveal>x</Reveal>);
  expect(document.documentElement).toHaveClass('hydrated');
});
