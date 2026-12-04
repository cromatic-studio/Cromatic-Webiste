'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

// Full-page capture that scrolls itself while in view; click opens a scrollable viewer
export default function LivePreview({ project: p }) {
  const frame = useRef(null);
  const viewer = useRef(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = frame.current;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute('data-live', e.isIntersecting && e.intersectionRatio >= 0.5), { threshold: [0, 0.5] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const close = () => viewer.current.close();

  return (
    <>
      <button type="button" ref={frame} className="frame frame--16x10 live" onClick={() => viewer.current.showModal()} aria-label={`View the full ${p.name} page`}>
        <span className="frame__bar" aria-hidden="true"><i /><i /><i /></span>
        <span className="frame__shot">
          <Image className="live__page" src={`/${p.capture}`} alt={p.imageAlt} width={1200} height={p.captureHeight} sizes="(min-width: 1024px) 560px, 100vw" />
        </span>
        <span className="live__hint" aria-hidden="true">View full page</span>
      </button>
      <dialog ref={viewer} className="viewer" aria-label={`${p.name}, full page`} onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="viewer__bar">
          <p className="t-h3">{p.name}</p>
          {p.url && (
            <a className="btn btn--ink" href={p.url} target="_blank" rel="noopener noreferrer">
              Visit site <span aria-hidden="true">↗</span>
            </a>
          )}
          <button type="button" className="viewer__close" onClick={close} aria-label="Close">×</button>
        </div>
        <div className="viewer__page">
          <Image src={`/${p.capture}`} alt={p.imageAlt} width={1200} height={p.captureHeight} sizes="min(1200px, 100vw)" />
        </div>
      </dialog>
    </>
  );
}
