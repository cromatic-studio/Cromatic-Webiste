'use client';
import { useEffect } from 'react';
import { BOOKING_URL } from '../config';
import { initBooking } from '../lib/booking';

// Plain link until cal.id's widget loads; then the widget opens its pop-up instead
export default function StartProject({ variant = 'gradient', className = '' }) {
  useEffect(() => initBooking(), []);
  return (
    <a
      className={`btn btn--${variant} ${className}`.trim()}
      href={BOOKING_URL}
      data-cal-link="cromatic/discovery-call"
      target="_blank"
      rel="noopener noreferrer"
    >
      Start a project <span aria-hidden="true">↗</span>
    </a>
  );
}
