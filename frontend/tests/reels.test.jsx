import { render, screen, fireEvent, act } from '@testing-library/react';
import ReelFrame from '../src/components/ReelFrame';
import Reels from '../src/components/Reels';

let observers, play, pause, reduce;
class FakeIO {
  constructor(cb) { this.cb = cb; this.disconnect = vi.fn(); observers.push(this); }
  observe() {}
  fire(ratio) { act(() => this.cb([{ isIntersecting: ratio > 0, intersectionRatio: ratio }])); }
}
beforeEach(() => {
  observers = [];
  reduce = false;
  vi.stubGlobal('IntersectionObserver', FakeIO);
  vi.stubGlobal('matchMedia', (q) => ({ matches: q.includes('reduce') && reduce }));
  play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.resolve());
  pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
});
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

const reel = { id: '01', title: 'Aditri Groups', video: 'reels/full.mp4', preview: 'reels/preview.mp4', poster: 'reels/poster.jpg', captions: null };
const video = (c) => c.querySelector('video');

test('without video files the frame shows a placeholder and its label', () => {
  const { container } = render(<ReelFrame reel={{ ...reel, video: null, preview: null }} total={3} />);
  expect(container.querySelector('[data-placeholder]')).not.toBeNull();
  expect(container.querySelector('video')).toBeNull();
  screen.getByText('Reel 01 / 03');
});

test('the preview is a muted, looping, inline video with a poster', () => {
  const { container } = render(<ReelFrame reel={reel} total={3} />);
  const v = video(container);
  expect(v.getAttribute('src')).toBe('/reels/preview.mp4');
  expect(v.getAttribute('poster')).toBe('/reels/poster.jpg');
  expect(v).toHaveAttribute('playsinline');
  expect([v.muted, v.loop]).toEqual([true, true]);
});

test('the preview plays only while at least 60% visible', () => {
  render(<ReelFrame reel={reel} total={3} />);
  observers[observers.length - 1].fire(0.3);
  expect(play).not.toHaveBeenCalled();
  observers[observers.length - 1].fire(0.7);
  expect(play).toHaveBeenCalledTimes(1);
  observers[observers.length - 1].fire(0);
  expect(pause).toHaveBeenCalled();
});

test('tapping play switches to the full reel from the start, with sound, not looping', () => {
  const { container } = render(<ReelFrame reel={reel} total={3} />);
  expect(video(container).getAttribute('src')).not.toBe('/reels/full.mp4');
  fireEvent.click(screen.getByRole('button', { name: 'Play Aditri Groups with sound' }));
  const v = video(container);
  expect(v.getAttribute('src')).toBe('/reels/full.mp4');
  expect([v.muted, v.loop, v.currentTime]).toEqual([false, false, 0]);
  expect(play).toHaveBeenCalled();
});

test('when the full reel ends the frame returns to the muted preview', () => {
  const { container } = render(<ReelFrame reel={reel} total={3} />);
  fireEvent.click(screen.getByRole('button', { name: /with sound/ }));
  fireEvent.ended(video(container));
  expect(video(container).getAttribute('src')).toBe('/reels/preview.mp4');
  expect(video(container).muted).toBe(true);
});

test('a preview longer than 15 s neither loops nor autoplays', () => {
  const { container } = render(<ReelFrame reel={reel} total={3} />);
  const v = video(container);
  Object.defineProperty(v, 'duration', { configurable: true, value: 20 });
  fireEvent.loadedMetadata(v);
  observers[observers.length - 1].fire(1);
  expect(v.loop).toBe(false);
  expect(play).not.toHaveBeenCalled();
});

test('reduced motion: previews never autoplay', () => {
  reduce = true;
  render(<ReelFrame reel={reel} total={3} />);
  observers.forEach((o) => o.fire(1));
  expect(play).not.toHaveBeenCalled();
});

test('blocked autoplay is swallowed', async () => {
  play.mockImplementation(() => Promise.reject(new DOMException('blocked', 'NotAllowedError')));
  render(<ReelFrame reel={reel} total={3} />);
  observers[observers.length - 1].fire(1);
  await act(() => Promise.resolve());
  expect(play).toHaveBeenCalled();
});

test('a captions file becomes a captions track', () => {
  const { container } = render(<ReelFrame reel={{ ...reel, captions: 'reels/c.vtt' }} total={3} />);
  const track = container.querySelector('track');
  expect(track).toHaveAttribute('kind', 'captions');
  expect(track).toHaveAttribute('src', '/reels/c.vtt');
});

test('starting one reel with sound returns another to its preview', () => {
  const { container } = render(<><ReelFrame reel={reel} total={3} /><ReelFrame reel={{ ...reel, id: '02', title: 'Cafe AI' }} total={3} /></>);
  fireEvent.click(screen.getByRole('button', { name: 'Play Aditri Groups with sound' }));
  fireEvent.click(screen.getByRole('button', { name: 'Play Cafe AI with sound' }));
  const [a, b] = container.querySelectorAll('video');
  expect(a.getAttribute('src')).toBe('/reels/preview.mp4');
  expect(a.muted).toBe(true);
  expect(b.getAttribute('src')).toBe('/reels/full.mp4');
});

test('the reels section shows three frames, each with a named play button', () => {
  render(<Reels />);
  expect(screen.getAllByRole('figure')).toHaveLength(3);
  screen.getByRole('button', { name: 'Play Reel 01 of 3 with sound' });
  screen.getByRole('button', { name: 'Play Reel 02 of 3 with sound' });
  screen.getByRole('button', { name: 'Play Reel 03 of 3 with sound' });
  expect(document.querySelector('#reels').textContent).not.toMatch(/Aditri|Cafe AI/);
});

test('a long preview whose metadata loaded before hydration still never loops or autoplays', () => {
  const dur = vi.spyOn(HTMLMediaElement.prototype, 'duration', 'get').mockReturnValue(30);
  const { container } = render(<ReelFrame reel={reel} total={3} />);
  observers[observers.length - 1].fire(1);
  expect(video(container).loop).toBe(false);
  expect(play).not.toHaveBeenCalled();
  dur.mockRestore();
});

test('a reel description, when set, shows under its title', () => {
  render(<ReelFrame reel={{ ...reel, desc: 'A launch film for a builder.' }} total={3} />);
  screen.getByText('A launch film for a builder.');
});

test('after "Play with sound" keyboard focus lands on the pause button', () => {
  render(<ReelFrame reel={reel} total={3} />);
  fireEvent.click(screen.getByRole('button', { name: 'Play Aditri Groups with sound' }));
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Pause Aditri Groups' }));
});
