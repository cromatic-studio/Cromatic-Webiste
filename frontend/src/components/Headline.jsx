'use client';
import { Fragment } from 'react';
import { useReveal } from '../lib/useReveal';

export default function Headline({ as: Tag = 'h2', lines, accentFrom = Infinity, load = false, className = '' }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`headline${load ? ' headline--load' : ''} ${className}`.trim()}>
      {lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && ' '}
          <span className={`headline__line${i >= accentFrom ? ' headline__line--accent' : ''}`}>
            <span className="headline__text" style={{ '--i': i }}>{line}</span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
