'use client';
import { useEffect, useRef } from 'react';

// Sets data-in="true" on the element the first time it scrolls into view
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    document.documentElement.classList.add('hydrated');
    const show = () => el.setAttribute('data-in', 'true');
    if (typeof IntersectionObserver === 'undefined') return show();
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      show();
      io.disconnect();
    }, { rootMargin: '0px 0px -12% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}
