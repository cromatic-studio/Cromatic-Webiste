'use client';
import { useEffect, useRef } from 'react';
import { trackCursor } from '../lib/cursor';
import GrainField from './GrainField';

const DARK = new Set(['ink', 'violet', 'purple']);
// offsets in px per unit of cursor offset (-0.5..0.5), from the approved prototype at K = 2.2
const SHIFT = { glow: -110, grain: -31, depthX: 39.6, depthY: 30.8, tilt: 15.4 };
const HALO = 300;
const SPOT = 260;

const px = (v) => `${+v.toFixed(3)}px`;
const move = (el, x, y) => { if (el) el.style.transform = `translate3d(${px(x)}, ${px(y)}, 0)`; };

// Grain, glow and cursor-reactive layers behind a section's content; frames only write transforms
export default function Atmosphere({ ground = 'ink', reactive = false, className = '', children }) {
  const root = useRef(null);
  const field = useRef(null);
  const dark = DARK.has(ground);

  useEffect(() => {
    if (!reactive) return;
    const el = root.current;
    const [glow, grain, halo, spot] = ['.atmo__glow', '.atmo__grain', '.atmo__halo', '.atmo__spot'].map((q) => el.querySelector(q));
    const depths = [...el.querySelectorAll('[data-depth]')].map((d) => ({ d, z: +d.dataset.depth, tilt: d.hasAttribute('data-tilt') }));
    let hover = false;
    return trackCursor(el, (s) => {
      move(glow, s.dx * SHIFT.glow, s.dy * SHIFT.glow);
      move(grain, s.dx * SHIFT.grain, s.dy * SHIFT.grain);
      const mx = (s.dx + 0.5) * s.w;
      const my = (s.dy + 0.5) * s.h;
      move(halo, mx - HALO, my - HALO);
      move(spot, mx - SPOT, my - SPOT);
      for (const { d, z, tilt } of depths) {
        const t = `translate3d(${px(s.dx * SHIFT.depthX * z)}, ${px(s.dy * SHIFT.depthY * z)}, 0)`;
        d.style.transform = tilt ? `perspective(900px) ${t} rotateY(${(s.dx * SHIFT.tilt).toFixed(2)}deg) rotateX(${(-s.dy * SHIFT.tilt).toFixed(2)}deg)` : t;
      }
      if (hover !== s.inside) {
        hover = s.inside;
        el.toggleAttribute('data-hover', hover);
      }
      return field.current?.step(s) ?? false;
    });
  }, [reactive]);

  return (
    <div ref={root} className={`atmo atmo--${ground}${reactive ? ' atmo--reactive' : ''} ${className}`.trim()}>
      {dark && <div className="atmo__layer atmo__glow" aria-hidden="true" />}
      <div className="atmo__layer atmo__grain" aria-hidden="true" />
      {reactive && (
        <>
          <div className="atmo__spot" aria-hidden="true" />
          <GrainField ref={field} ink={!dark} />
          <div className="atmo__halo" aria-hidden="true" />
        </>
      )}
      <div className="atmo__content">{children}</div>
    </div>
  );
}
