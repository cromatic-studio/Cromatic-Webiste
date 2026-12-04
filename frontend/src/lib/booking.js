const WIDGET_SRC = 'https://koalendar.com/assets/widget.js';
let started = false;

// Loads Koalendar's widget once; it opens its pop-up for any [data-koalendar-widget] link
export function initBooking() {
  if (started || typeof window === 'undefined') return;
  started = true;
  const K = (window.Koalendar = window.Koalendar || function () { (K.props = K.props || []).push(arguments); });
  const s = document.createElement('script');
  s.src = WIDGET_SRC;
  s.async = true;
  document.head.appendChild(s);
  K('init');
}
