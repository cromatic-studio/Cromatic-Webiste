import { render, screen, fireEvent, cleanup } from '@testing-library/react';

const WIDGET = 'https://koalendar.com/assets/widget.js';
const URL_ = 'https://koalendar.com/e/meet-with-cromatic';

// booking.js keeps module state, so each test gets a fresh copy
async function fresh() {
  vi.resetModules();
  cleanup();
  document.head.innerHTML = '';
  delete window.Koalendar;
  const booking = await import('../src/lib/booking');
  const { default: StartProject } = await import('../src/components/StartProject');
  return { ...booking, StartProject };
}
const scripts = () => [...document.head.querySelectorAll('script')].filter((s) => s.src === WIDGET);

test('StartProject is a real link to the Koalendar page, marked for the widget', async () => {
  const { StartProject } = await fresh();
  render(<StartProject variant="gradient" />);
  const a = screen.getByRole('link', { name: /Start a project/ });
  expect(a.getAttribute('href')).toBe(URL_); // widget matches href exactly
  expect(a).toHaveAttribute('data-koalendar-widget');
  expect(a).toHaveAttribute('target', '_blank');
  expect(a.getAttribute('rel')).toContain('noopener');
  expect(a).toHaveClass('btn', 'btn--gradient');
});

test('without the widget, clicking navigates normally', async () => {
  const { StartProject } = await fresh();
  render(<StartProject variant="ivory" />);
  expect(fireEvent.click(screen.getByRole('link'))).toBe(true);
});

test('initBooking adds the widget once and queues init for it', async () => {
  const { initBooking } = await fresh();
  initBooking();
  initBooking();
  expect(scripts()).toHaveLength(1);
  expect(window.Koalendar.props.map((args) => args[0])).toEqual(['init']);
});

test('several buttons load the widget once', async () => {
  const { StartProject } = await fresh();
  render(<><StartProject /><StartProject /></>);
  expect(scripts()).toHaveLength(1);
});
