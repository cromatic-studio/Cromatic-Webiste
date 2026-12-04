import { easeToward, isStill, trackCursor } from '../src/lib/cursor';

let frames;
function setup({ reduce = false, coarse = false, hidden = false } = {}) {
  frames = [];
  vi.stubGlobal('matchMedia', (q) => ({ matches: (q.includes('reduce') && reduce) || (q.includes('coarse') && coarse) }));
  vi.stubGlobal('requestAnimationFrame', vi.fn((cb) => frames.push(cb)));
  vi.stubGlobal('cancelAnimationFrame', vi.fn());
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => hidden });
  const el = document.createElement('div');
  el.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 100 });
  return el;
}
const runFrame = () => frames.shift()?.();
const move = (el, x, y) => el.dispatchEvent(Object.assign(new Event('pointermove'), { clientX: x, clientY: y }));
afterEach(() => vi.unstubAllGlobals());

test('easeToward moves 7% of the way per frame', () => {
  expect(easeToward(0, 1)).toBeCloseTo(0.07, 10);
  expect(easeToward(1, 1)).toBe(1);
});

test.each([
  [{ reduce: true }, true], [{ coarse: true }, true], [{}, false],
])('isStill with %o is %s', (opts, want) => {
  setup(opts);
  expect(isStill()).toBe(want);
});

test('still visitors get no pointer listeners', () => {
  const el = setup({ reduce: true });
  const add = vi.spyOn(el, 'addEventListener');
  trackCursor(el, vi.fn());
  expect(add).not.toHaveBeenCalled();
});

test('pointer at the right edge eases dx toward +0.5', () => {
  const el = setup();
  const onFrame = vi.fn(() => false);
  trackCursor(el, onFrame);
  move(el, 200, 50);
  runFrame();
  const s = onFrame.mock.calls[0][0];
  expect(s.dx).toBeCloseTo(0.035, 6);
  expect(s.dy).toBeCloseTo(0, 6);
  expect([s.x, s.y, s.inside]).toEqual([200, 50, true]);
});

test('the frame loop stops once eased values settle and the callback is done', () => {
  const el = setup();
  trackCursor(el, () => false);
  move(el, 150, 50);
  let n = 0;
  while (frames.length && n < 2000) { runFrame(); n++; }
  expect(frames).toHaveLength(0);
  expect(n).toBeLessThan(2000);
});

test('the callback can keep the loop alive while the grain is still moving', () => {
  const el = setup();
  let keep = 3;
  trackCursor(el, () => keep-- > 0);
  move(el, 100, 50);
  for (let i = 0; i < 4; i++) runFrame();
  expect(frames).toHaveLength(0);
});

test('a hidden tab schedules no frames', () => {
  const el = setup({ hidden: true });
  trackCursor(el, vi.fn());
  move(el, 100, 50);
  expect(requestAnimationFrame).not.toHaveBeenCalled();
});

test('stop removes listeners and cancels the pending frame', () => {
  const el = setup();
  const remove = vi.spyOn(el, 'removeEventListener');
  const stop = trackCursor(el, () => false);
  move(el, 100, 50);
  stop();
  expect(remove).toHaveBeenCalledWith('pointermove', expect.any(Function));
  expect(cancelAnimationFrame).toHaveBeenCalledWith(1);
  move(el, 120, 50);
  expect(requestAnimationFrame).toHaveBeenCalledTimes(1);
});
