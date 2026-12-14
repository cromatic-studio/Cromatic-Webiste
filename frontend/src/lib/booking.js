const WIDGET_SRC = 'https://cal.id/embed-link/embed.js';
let started = false;

// Loads cal.id's widget once; it opens its pop-up for any [data-cal-link] link
export function initBooking() {
  if (started || typeof window === 'undefined') return;
  started = true;
  const Cal = (window.Cal = window.Cal || function () { (Cal.props = Cal.props || []).push(arguments); });
  const s = document.createElement('script');
  s.src = WIDGET_SRC;
  s.async = true;
  document.head.appendChild(s);
  Cal('init', { origin: 'https://cal.id' });
}
