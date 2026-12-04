'use client';
import { useEffect, useImperativeHandle, useRef } from 'react';
import { createField, stepField, FIELD } from '../lib/field';

const LEVELS = 4;

// groups specks by tint and one of four alpha levels
function bucketize(specks, colors) {
  const { alphaMin, alphaMax } = FIELD;
  const step = (alphaMax - alphaMin) / LEVELS;
  const map = new Map();
  for (const p of specks) {
    const level = Math.min(LEVELS - 1, Math.floor((p.alpha - alphaMin) / step));
    const key = p.tint * LEVELS + level;
    if (!map.has(key)) map.set(key, { color: colors[p.tint], alpha: alphaMin + (level + 0.5) * step, specks: [] });
    map.get(key).specks.push(p);
  }
  return [...map.values()];
}

// Canvas of deflecting specks; the parent's frame loop drives it through ref.step()
export default function GrainField({ ink = false, ref }) {
  const canvas = useRef(null);
  const state = useRef({ specks: [], buckets: [], w: 0, h: 0 });

  // redraws only the given region, clipped so specks on its edge are not painted twice;
  // one colour and alpha per bucket, so the canvas never switches style per speck
  const draw = (x = 0, y = 0, w = state.current.w, h = state.current.h) => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.clearRect(x, y, w, h);
    for (const b of state.current.buckets) {
      ctx.fillStyle = b.color;
      ctx.globalAlpha = b.alpha;
      for (const p of b.specks) {
        if (p.x + p.size >= x && p.x <= x + w && p.y + p.size >= y && p.y <= y + h) ctx.fillRect(p.x, p.y, p.size, p.size);
      }
    }
    ctx.restore();
  };

  useImperativeHandle(ref, () => ({
    step(s) {
      const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
      const moving = stepField(state.current.specks, s.inside ? s : null, box);
      if (box.x1 >= box.x0) {
        const x = Math.floor(box.x0) - 1;
        const y = Math.floor(box.y0) - 1;
        draw(x, y, Math.ceil(box.x1) + 1 - x, Math.ceil(box.y1) + 1 - y);
      }
      return moving;
    },
  }), []);

  useEffect(() => {
    const c = canvas.current;
    const box = c.parentElement;
    const build = () => {
      // 1x on purpose: specks are 1 px dots, and 2x would quadruple the pixels cleared every frame
      const { width: w, height: h } = box.getBoundingClientRect();
      c.width = Math.round(w);
      c.height = Math.round(h);
      const css = getComputedStyle(c);
      const colors = [css.getPropertyValue(ink ? '--ink' : '--ivory').trim(), css.getPropertyValue('--orange').trim(), css.getPropertyValue('--pink').trim()];
      const specks = createField(w, h);
      state.current = { specks, buckets: bucketize(specks, colors), w, h };
      draw();
    };
    if (typeof ResizeObserver === 'undefined') return build();
    const ro = new ResizeObserver(build);
    ro.observe(box);
    return () => ro.disconnect();
  }, [ink]);

  return <canvas ref={canvas} className="atmo__layer atmo__field" aria-hidden="true" />;
}
