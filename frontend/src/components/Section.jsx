'use client';
import { useReveal } from '../lib/useReveal';
import Atmosphere from './Atmosphere';

export default function Section({ id, tone = 'ivory', wipe = 'none', atmosphere, className = '', children }) {
  const ref = useReveal();
  const body = <div className="section__body">{children}</div>;
  return (
    <section
      id={id}
      ref={ref}
      data-reveal={wipe === 'none' ? undefined : 'wipe'}
      className={`section section--${tone} wipe--${wipe} ${className}`.trim()}
    >
      {atmosphere ? <Atmosphere ground={tone} reactive={atmosphere.reactive}>{body}</Atmosphere> : body}
    </section>
  );
}
