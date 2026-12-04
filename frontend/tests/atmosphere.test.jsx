import { createRef } from 'react';
import { render, act } from '@testing-library/react';
import Atmosphere from '../src/components/Atmosphere';
import GrainField from '../src/components/GrainField';
import Depth from '../src/components/Depth';

let frames, observers, ctx;
beforeEach(() => {
  frames = [];
  observers = [];
  ctx = { setTransform: vi.fn(), clearRect: vi.fn(), fillRect: vi.fn(), fillStyle: '', save: vi.fn(), restore: vi.fn(), beginPath: vi.fn(), rect: vi.fn(), clip: vi.fn() };
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
  vi.stubGlobal('requestAnimationFrame', (cb) => frames.push(cb));
  vi.stubGlobal('cancelAnimationFrame', vi.fn());
  vi.stubGlobal('devicePixelRatio', 3);
  vi.stubGlobal('ResizeObserver', class {
    constructor(cb) { this.cb = cb; this.disconnect = vi.fn(); observers.push(this); }
    observe() {}
  });
  HTMLCanvasElement.prototype.getContext = () => ctx;
  HTMLElement.prototype.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 100 });
});
afterEach(() => vi.unstubAllGlobals());

test('a static atmosphere has grain but no speck canvas', () => {
  const { container } = render(<Atmosphere ground="ivory" reactive={false}>hi</Atmosphere>);
  expect(container.querySelector('.atmo__grain')).not.toBeNull();
  expect(container.querySelector('canvas')).toBeNull();
  expect(container).toHaveTextContent('hi');
});

test('a reactive atmosphere adds one speck canvas', () => {
  const { container } = render(<Atmosphere ground="ink" reactive>hi</Atmosphere>);
  expect(container.querySelectorAll('canvas')).toHaveLength(1);
});

const moveTo = (root, x, y) => act(() => {
  root.dispatchEvent(Object.assign(new Event('pointermove'), { clientX: x, clientY: y }));
  frames.shift()();
});

test('moving the pointer moves layers by transform only, without restyling the section', () => {
  const { container } = render(<Atmosphere ground="ink" reactive><Depth z={1}>card</Depth></Atmosphere>);
  const root = container.firstChild;
  moveTo(root, 200, 50);
  expect(root.getAttribute('style') ?? '').toBe('');
  expect(root.querySelector('.atmo__glow').style.transform).toMatch(/^translate3d\(-3\.85px, 0(px)?, 0(px)?\)$/);
  expect(root.querySelector('[data-depth]').style.transform).toMatch(/^translate3d\(1\.386px, 0(px)?, 0(px)?\)$/);
  expect(root).toHaveAttribute('data-hover');
});

test('the halo and the lit grain spot follow the cursor as small moving elements', () => {
  const { container } = render(<Atmosphere ground="ink" reactive>hi</Atmosphere>);
  const root = container.firstChild;
  moveTo(root, 200, 50);
  const halo = root.querySelector('.atmo__halo');
  const spot = root.querySelector('.atmo__spot');
  expect(halo.style.transform).toMatch(/^translate3d\(/);
  expect(spot.style.transform).toMatch(/^translate3d\(/);
});

test('the speck canvas renders at 1x even on high-density screens, and draws specks', () => {
  const { container } = render(<GrainField />);
  act(() => observers[0].cb());
  const canvas = container.querySelector('canvas');
  expect([canvas.width, canvas.height]).toEqual([200, 100]);
  expect(ctx.fillRect).toHaveBeenCalled();
});

test('drawing batches specks by colour instead of switching colour per speck', () => {
  let styleChanges = 0;
  Object.defineProperty(ctx, 'fillStyle', { set() { styleChanges++; }, get() { return ''; }, configurable: true });
  render(<GrainField />);
  act(() => observers[0].cb());
  expect(ctx.fillRect.mock.calls.length).toBeGreaterThan(100);
  expect(styleChanges).toBeLessThanOrEqual(12);
});

test('unmounting the speck canvas disconnects its resize observer', () => {
  const { unmount } = render(<GrainField />);
  unmount();
  expect(observers[0].disconnect).toHaveBeenCalled();
});

test('Depth marks its depth and tilt for the Atmosphere to drive', () => {
  const { container } = render(<><Depth z={1.6}>a</Depth><Depth z={1} tilt>b</Depth></>);
  const [a, b] = container.children;
  expect(a).toHaveAttribute('data-depth', '1.6');
  expect(a).not.toHaveAttribute('data-tilt');
  expect(b).toHaveAttribute('data-tilt');
});

test('without ResizeObserver the speck canvas still sizes and draws once', () => {
  vi.stubGlobal('ResizeObserver', undefined);
  const { container } = render(<GrainField />);
  expect(container.querySelector('canvas').width).toBe(200);
  expect(ctx.fillRect).toHaveBeenCalled();
});

test('a step clears and redraws only the region where specks moved', () => {
  HTMLElement.prototype.getBoundingClientRect = () => ({ left: 0, top: 0, width: 1200, height: 800 });
  const ref = createRef();
  render(<GrainField ref={ref} />);
  act(() => observers[0].cb());
  ctx.clearRect.mockClear();
  ref.current.step({ inside: true, x: 5, y: 5, vx: 0, vy: 0 });
  const [, , w, h] = ctx.clearRect.mock.calls.at(-1);
  expect(w * h).toBeLessThan((1200 * 800) / 4);
  expect(ctx.clip).toHaveBeenCalled();
});

test('a step where nothing moves draws nothing', () => {
  const ref = createRef();
  render(<GrainField ref={ref} />);
  act(() => observers[0].cb());
  ctx.clearRect.mockClear();
  ref.current.step({ inside: false });
  expect(ctx.clearRect).not.toHaveBeenCalled();
});
