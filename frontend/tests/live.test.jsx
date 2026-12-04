import { render, screen, fireEvent, act } from '@testing-library/react';
import ProjectCard from '../src/components/ProjectCard';

let observers, reduce;
class FakeIO {
  constructor(cb) { this.cb = cb; this.disconnect = vi.fn(); observers.push(this); }
  observe(el) { this.el = el; }
  fire(ratio) { act(() => this.cb([{ isIntersecting: ratio > 0, intersectionRatio: ratio, target: this.el }])); }
}
beforeEach(() => {
  observers = [];
  reduce = false;
  vi.stubGlobal('IntersectionObserver', FakeIO);
  vi.stubGlobal('matchMedia', (q) => ({ matches: q.includes('reduce') && reduce }));
  HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); };
  HTMLDialogElement.prototype.close = function () { this.removeAttribute('open'); };
});
afterEach(() => vi.unstubAllGlobals());

const site = {
  id: 'C-01', name: 'Test Co', monogram: 'TC', kind: 'client', status: 'completed', category: 'Website', tone: 'orange',
  desc: 'A website.', url: 'https://example.com/', image: 'work/x.jpg', imageAlt: 'Home page of Test Co',
  capture: 'work/x-full.jpg', captureHeight: 6000,
};
const preview = () => screen.getByRole('button', { name: 'View the full Test Co page' });

test('a site with a capture shows its full page inside the 16:10 frame', () => {
  render(<ProjectCard project={site} />);
  const img = preview().querySelector('img');
  expect(img.getAttribute('src')).toBe('/work/x-full.jpg');
  expect(img).toHaveAttribute('alt', 'Home page of Test Co');
  expect(preview()).toHaveClass('frame--16x10');
});

test('the page scrolls itself only while at least half the frame is visible', () => {
  render(<ProjectCard project={site} />);
  const io = observers[observers.length - 1];
  io.fire(0.3);
  expect(preview()).not.toHaveAttribute('data-live');
  io.fire(0.8);
  expect(preview()).toHaveAttribute('data-live');
  io.fire(0);
  expect(preview()).not.toHaveAttribute('data-live');
});

test('reduced motion: the preview never scrolls itself', () => {
  reduce = true;
  render(<ProjectCard project={site} />);
  observers.forEach((o) => o.fire(1));
  expect(preview()).not.toHaveAttribute('data-live');
});

test('clicking the preview opens a full-page viewer with a link to the live site, and it closes', () => {
  render(<ProjectCard project={site} />);
  const dialog = document.querySelector('dialog');
  expect(dialog).not.toHaveAttribute('open');
  fireEvent.click(preview());
  expect(dialog).toHaveAttribute('open');
  expect(dialog.querySelector('img').getAttribute('src')).toBe('/work/x-full.jpg');
  expect(dialog.querySelector('a[href="https://example.com/"]')).not.toBeNull();
  fireEvent.click(dialog.querySelector('button[aria-label="Close"]'));
  expect(dialog).not.toHaveAttribute('open');
});

test('clicking the backdrop closes the viewer', () => {
  render(<ProjectCard project={site} />);
  fireEvent.click(preview());
  const dialog = document.querySelector('dialog');
  fireEvent.click(dialog);
  expect(dialog).not.toHaveAttribute('open');
});
