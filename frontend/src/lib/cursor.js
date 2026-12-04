export const isStill = () =>
  typeof window === 'undefined' ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  window.matchMedia('(pointer: coarse)').matches;

export const easeToward = (current, target, rate = 0.07) => current + (target - current) * rate;

// Eased cursor state (plus el's size) for el; onFrame returns true to request another frame. Returns stop().
export function trackCursor(el, onFrame) {
  if (isStill()) return () => {};
  let tx = 0, ty = 0, dx = 0, dy = 0, x = 0, y = 0, lx = 0, ly = 0, vx = 0, vy = 0, w = 0, h = 0;
  let inside = false, raf = 0, visible = true;

  const schedule = () => {
    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const cancel = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };
  function frame() {
    raf = 0;
    dx = easeToward(dx, tx);
    dy = easeToward(dy, ty);
    vx *= 0.9;
    vy *= 0.9;
    const more = onFrame({ dx, dy, x, y, vx, vy, inside, w, h });
    if (more || Math.abs(tx - dx) > 0.0005 || Math.abs(ty - dy) > 0.0005) schedule();
  }
  const move = (e) => {
    const r = el.getBoundingClientRect();
    w = r.width;
    h = r.height;
    x = e.clientX - r.left;
    y = e.clientY - r.top;
    vx = x - lx;
    vy = y - ly;
    lx = x;
    ly = y;
    tx = x / r.width - 0.5;
    ty = y / r.height - 0.5;
    inside = true;
    schedule();
  };
  const leave = () => {
    inside = false;
    tx = ty = 0;
    schedule();
  };
  const onVisibility = () => (document.hidden ? cancel() : schedule());

  el.addEventListener('pointermove', move);
  el.addEventListener('pointerleave', leave);
  document.addEventListener('visibilitychange', onVisibility);
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? schedule() : cancel(); })
    : null;
  io?.observe(el);

  return () => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerleave', leave);
    document.removeEventListener('visibilitychange', onVisibility);
    io?.disconnect();
    cancel();
  };
}
