'use client';
import { useEffect, useRef, useState } from 'react';

const SOUND_EVENT = 'cromatic:reel-sound';
const pad = (n) => String(n).padStart(2, '0');

// 9:16 reel: muted preview loops while in view; a tap plays the full reel with sound
export default function ReelFrame({ reel, index = 0, total = 3 }) {
  const video = useRef(null);
  const pauseButton = useRef(null);
  const mode = useRef('preview');
  const inView = useRef(false);
  const [full, setFull] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const name = reel.title ?? `Reel ${reel.id} of ${total}`;
  const hasVideo = Boolean(reel.video || reel.preview);

  const tryPlay = () => video.current?.play()?.catch(() => {});
  // read duration directly: metadata may load before hydration attaches onLoadedMetadata
  const long = () => video.current?.duration > 15;
  const canAutoplay = () => reel.preview && !long() && !matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    mode.current = full ? 'full' : 'preview';
    if (full) {
      v.muted = false;
      v.loop = false;
      v.currentTime = 0;
      tryPlay();
      pauseButton.current?.focus();
      window.dispatchEvent(new CustomEvent(SOUND_EVENT, { detail: reel.id }));
    } else {
      v.muted = true;
      v.loop = !long();
      if (inView.current && canAutoplay()) tryPlay();
    }
  }, [full]);

  useEffect(() => {
    const others = (e) => e.detail !== reel.id && setFull(false);
    window.addEventListener(SOUND_EVENT, others);
    if (!reel.preview || typeof IntersectionObserver === 'undefined') return () => window.removeEventListener(SOUND_EVENT, others);
    const io = new IntersectionObserver(([e]) => {
      inView.current = e.isIntersecting && e.intersectionRatio >= 0.6;
      if (mode.current !== 'preview') return;
      if (inView.current && canAutoplay()) tryPlay();
      else video.current?.pause();
    }, { threshold: [0, 0.6] });
    io.observe(video.current);
    return () => {
      window.removeEventListener(SOUND_EVENT, others);
      io.disconnect();
    };
  }, []);

  const onMeta = (e) => {
    if (mode.current !== 'preview' || !long()) return;
    e.currentTarget.loop = false;
    e.currentTarget.pause();
  };
  const togglePause = () => {
    if (paused) tryPlay();
    else video.current.pause();
    setPaused(!paused);
  };
  const toggleMute = () => {
    video.current.muted = !muted;
    setMuted(!muted);
  };
  const start = () => {
    setPaused(false);
    setMuted(false);
    setFull(true);
  };

  return (
    <figure className="reel" data-reveal="card" style={{ '--i': index }}>
      <div className="reel__device">
        {hasVideo ? (
          <video
            ref={video}
            className="reel__screen"
            src={full ? `/${reel.video}` : reel.preview ? `/${reel.preview}` : undefined}
            poster={reel.poster ? `/${reel.poster}` : undefined}
            muted
            playsInline
            preload="metadata"
            onLoadedMetadata={onMeta}
            onEnded={() => full && setFull(false)}
          >
            {reel.captions && <track kind="captions" src={`/${reel.captions}`} srcLang="en" label="English" default />}
          </video>
        ) : (
          <div className="reel__screen" data-placeholder="">
            {reel.poster && <img src={`/${reel.poster}`} alt="" />}
          </div>
        )}
        {reel.video && !full && (
          <button type="button" className="reel__play" onClick={start} aria-label={`Play ${name} with sound`}>
            <span className="reel__play-icon" aria-hidden="true">▶</span>
            <span aria-hidden="true">Play with sound</span>
          </button>
        )}
        {full && (
          <div className="reel__controls">
            <button type="button" ref={pauseButton} onClick={togglePause} aria-label={`${paused ? 'Play' : 'Pause'} ${name}`}>
              <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
            </button>
            <button type="button" onClick={toggleMute} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>
              <span aria-hidden="true">{muted ? 'Sound off' : 'Sound on'}</span>
            </button>
          </div>
        )}
      </div>
      <figcaption className="reel__caption">
        <span className="t-eyebrow">Reel {reel.id} / {pad(total)}</span>
        {reel.title && <span className="reel__title">{reel.title}</span>}
        {reel.desc && <span className="reel__desc">{reel.desc}</span>}
      </figcaption>
    </figure>
  );
}
