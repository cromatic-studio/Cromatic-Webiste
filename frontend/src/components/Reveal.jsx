'use client';
import { useReveal } from '../lib/useReveal';

// Group whose [data-reveal] children (cards, tags, drawn icons) animate in together
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} data-reveal-group="" className={className || undefined} {...rest}>
      {children}
    </Tag>
  );
}
