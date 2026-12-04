// Deflecting grain: values from the approved prototype at strength "Stronger" (K = 2.2)
export const FIELD = { spacing: 11, sizeMin: 0.6, sizeMax: 1.4, alphaMin: 0.14, alphaMax: 0.48, reach: 189, push: 3.3, wake: 0.1, spring: 0.05, damping: 0.84, velClamp: 30 };

const clamp = (v) => Math.max(-FIELD.velClamp, Math.min(FIELD.velClamp, v));

export function createField(width, height, rand = Math.random) {
  const { spacing: s, sizeMin, sizeMax, alphaMin, alphaMax } = FIELD;
  const out = [];
  for (let y = s / 2; y < height; y += s) {
    for (let x = s / 2; x < width; x += s) {
      const hx = x + (rand() - 0.5) * s;
      const hy = y + (rand() - 0.5) * s;
      const q = rand();
      out.push({
        hx, hy, x: hx, y: hy, vx: 0, vy: 0,
        size: sizeMin + rand() * (sizeMax - sizeMin),
        alpha: alphaMin + rand() * (alphaMax - alphaMin),
        tint: q < 0.9 ? 0 : q < 0.96 ? 1 : 2,
      });
    }
  }
  return out;
}

// Advances every speck one frame; returns true while any is still moving. Optional box grows to cover every speck that moved
export function stepField(specks, cursor, box) {
  const { reach, push, wake, spring, damping } = FIELD;
  const r2 = reach * reach;
  const cvx = cursor ? clamp(cursor.vx) : 0;
  const cvy = cursor ? clamp(cursor.vy) : 0;
  let moving = false;
  for (const p of specks) {
    if (cursor) {
      const dx = p.x - cursor.x;
      const dy = p.y - cursor.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < r2 && d2 > 0.01) {
        const d = Math.sqrt(d2);
        const f = (1 - d / reach) ** 2;
        p.vx += (dx / d) * f * push + cvx * f * wake;
        p.vy += (dy / d) * f * push + cvy * f * wake;
      }
    }
    p.vx = (p.vx + (p.hx - p.x) * spring) * damping;
    p.vy = (p.vy + (p.hy - p.y) * spring) * damping;
    const ox = p.x;
    const oy = p.y;
    p.x += p.vx;
    p.y += p.vy;
    if (box && (p.x !== ox || p.y !== oy)) {
      box.x0 = Math.min(box.x0, ox, p.x);
      box.y0 = Math.min(box.y0, oy, p.y);
      box.x1 = Math.max(box.x1, ox + p.size, p.x + p.size);
      box.y1 = Math.max(box.y1, oy + p.size, p.y + p.size);
    }
    if (Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(p.hx - p.x) + Math.abs(p.hy - p.y) > 0.05) moving = true;
  }
  return moving;
}
