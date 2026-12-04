// @vitest-environment node
import { renderToString } from 'react-dom/server';
import Home from '../src/app/page';

test('the page renders on the server without browser APIs', () => {
  const html = renderToString(<Home />);
  expect(html).toContain('Ideas.');
  expect(html).toContain('Built for what');
  expect(html).toContain('href="https://koalendar.com/e/meet-with-cromatic"');
});

test('the server HTML carries the structured data graph', () => {
  const html = renderToString(<Home />);
  const m = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/);
  expect(m).not.toBeNull();
  const data = JSON.parse(m[1]);
  expect(data['@graph'].map((n) => n['@type'])).toContain('Organization');
});
