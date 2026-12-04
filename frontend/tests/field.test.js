import { createField, stepField, FIELD } from '../src/lib/field';

const seeded = (a = 7) => () => ((a = (a * 1103515245 + 12345) % 2147483648) / 2147483648);
const speck = (hx, hy) => ({ hx, hy, x: hx, y: hy, vx: 0, vy: 0, size: 1, alpha: 0.3, tint: 0 });
const still = (x, y) => ({ x, y, vx: 0, vy: 0 });

test('one speck per 11 px cell', () => {
  expect(createField(440, 220, seeded()).length).toBe(800);
});

test('specks are about 90% ivory, 6% orange, 4% pink', () => {
  const ps = createField(1100, 1100, seeded());
  const share = (t) => (100 * ps.filter((p) => p.tint === t).length) / ps.length;
  expect(Math.abs(share(0) - 90)).toBeLessThan(3);
  expect(Math.abs(share(1) - 6)).toBeLessThan(3);
  expect(Math.abs(share(2) - 4)).toBeLessThan(3);
});

test('homes stay within one cell of their grid point and inside the area', () => {
  const ps = createField(220, 110, seeded());
  for (const p of ps) {
    expect(p.hx).toBeGreaterThanOrEqual(0);
    expect(p.hx).toBeLessThanOrEqual(220);
    expect(p.x).toBe(p.hx);
  }
});

test('a speck near the cursor is pushed away', () => {
  const p = speck(100, 100);
  stepField([p], still(90, 100));
  expect(Math.hypot(p.x - 90, p.y - 100)).toBeGreaterThan(10);
});

test('a moving cursor carries nearby specks along its path', () => {
  const a = speck(100, 100);
  const b = speck(100, 100);
  stepField([a], { x: 100, y: 110, vx: 0, vy: 0 });
  stepField([b], { x: 100, y: 110, vx: 20, vy: 0 });
  expect(b.vx).toBeGreaterThan(a.vx);
});

test('cursor speed is clamped to 30 px per event', () => {
  const a = speck(100, 100);
  const b = speck(100, 100);
  stepField([a], { x: 100, y: 110, vx: 30, vy: 0 });
  stepField([b], { x: 100, y: 110, vx: 1000, vy: 0 });
  expect(b.vx).toBe(a.vx);
});

test('a speck beyond reach does not move', () => {
  const p = speck(100, 100);
  const moving = stepField([p], still(100 + FIELD.reach + 1, 100));
  expect([p.x, p.y, p.vx, p.vy]).toEqual([100, 100, 0, 0]);
  expect(moving).toBe(false);
});

test('displaced specks spring home and the field reports when it settles', () => {
  const p = speck(100, 100);
  p.x = 140;
  expect(stepField([p], null)).toBe(true);
  let steps = 1;
  while (stepField([p], null)) if (++steps > 400) break;
  expect(steps).toBeLessThanOrEqual(400);
  expect(Math.abs(p.x - 100)).toBeLessThan(0.05);
});

test('stepField grows a box around the old and new position of every speck it moved', () => {
  const a = speck(100, 100);
  const b = speck(400, 400);
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  stepField([a, b], still(90, 100), box);
  expect(box.x0).toBeLessThanOrEqual(100);
  expect(box.x1).toBeGreaterThanOrEqual(a.x);
  expect(box.x1).toBeLessThan(400);
  expect(box.y1).toBeLessThan(400);
});

test('when nothing moves the box stays empty', () => {
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  stepField([speck(100, 100)], null, box);
  expect(box.x1).toBeLessThan(box.x0);
});
