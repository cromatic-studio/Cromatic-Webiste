import { siteUrl, PAGES, pageMetadata, buildMetadata, buildJsonLd, serializeJsonLd } from '../src/lib/seo';
import robots from '../src/app/robots';
import sitemap from '../src/app/sitemap';
import manifest from '../src/app/manifest';

const BASE = 'https://cromatic.example';
const noContact = { email: '', phone: '', instagram: '', linkedin: '' };

test.each([
  [{ SITE_URL: 'https://cromatic.example/' }, 'https://cromatic.example'],
  [{ URL: 'https://cromatic.netlify.app' }, 'https://cromatic.netlify.app'],
  [{ VERCEL_PROJECT_PRODUCTION_URL: 'cromatic.vercel.app' }, 'https://cromatic.vercel.app'],
  [{ SITE_URL: 'https://a.example', URL: 'https://b.example' }, 'https://a.example'],
  [{}, 'http://localhost:3000'],
])('siteUrl(%o) is %s', (env, want) => {
  expect(siteUrl(env)).toBe(want);
});

test('metadata sets the canonical, social cards and large image previews', () => {
  const m = buildMetadata({ SITE_URL: BASE });
  expect(m.metadataBase.href).toBe(`${BASE}/`);
  expect(m.title.default).toMatch(/^Cromatic/);
  expect(m.title.template).toBe('%s · Cromatic');
  expect(m.description.length).toBeGreaterThanOrEqual(70);
  expect(m.description.length).toBeLessThanOrEqual(160);
  expect(m.alternates.canonical).toBe('/');
  expect(m.openGraph).toMatchObject({ type: 'website', siteName: 'Cromatic', locale: 'en_IN', url: '/' });
  expect(m.twitter.card).toBe('summary_large_image');
  expect(m.robots.googleBot['max-image-preview']).toBe('large');
  expect(m.verification).toBeUndefined();
});

test('search console tokens come from the environment', () => {
  const m = buildMetadata({ SITE_URL: BASE, GOOGLE_SITE_VERIFICATION: 'g-token', BING_SITE_VERIFICATION: 'b-token' });
  expect(m.verification).toEqual({ google: 'g-token', other: { 'msvalidate.01': 'b-token' } });
});

test('robots allows everything and points at the sitemap', () => {
  process.env.SITE_URL = BASE;
  expect(robots()).toEqual({ rules: { userAgent: '*', allow: '/' }, sitemap: `${BASE}/sitemap.xml` });
  delete process.env.SITE_URL;
});

test('the sitemap lists the home page with its images, then every standalone page', () => {
  process.env.SITE_URL = BASE;
  const [home, ...rest] = sitemap();
  delete process.env.SITE_URL;
  expect(home.url).toBe(`${BASE}/`);
  expect(home.images).toContain(`${BASE}/work/roast-room.jpg`);
  expect(home.images).toContain(`${BASE}/reels/reel-1.jpg`);
  home.images.forEach((u) => expect(u.startsWith(`${BASE}/`)).toBe(true));
  expect(rest.map((p) => p.url)).toEqual(['/services', '/work', '/reels', '/faq'].map((p) => `${BASE}${p}`));
});

test.each(Object.entries(PAGES))('the %s page has its own canonical, title and description', (_, page) => {
  const m = pageMetadata(page);
  expect(m.alternates.canonical).toBe(page.path);
  expect(m.openGraph.url).toBe(page.path);
  expect(m.title.length).toBeLessThanOrEqual(60);
  expect(m.description.length).toBeGreaterThanOrEqual(70);
  expect(m.description.length).toBeLessThanOrEqual(160);
  expect(m.openGraph.title).toBe(`${page.title} · Cromatic`);
  expect(m.openGraph.images[0].url).toBe('/opengraph-image.png');
  expect(m.twitter.images[0].url).toBe('/twitter-image.png');
});

test('the web manifest names the site and offers 192 and 512 px icons', () => {
  const m = manifest();
  expect(m).toMatchObject({ name: 'Cromatic', short_name: 'Cromatic', start_url: '/', display: 'standalone' });
  expect(m.icons.map((i) => i.sizes)).toEqual(expect.arrayContaining(['192x192', '512x512']));
});

const graph = (contact = noContact) => buildJsonLd({ base: BASE, contact })['@graph'];
const ofType = (t, contact) => graph(contact).filter((n) => n['@type'] === t);

test('structured data describes the organisation with its logo and six services', () => {
  const [org] = ofType('Organization');
  expect(org.url).toBe(`${BASE}/`);
  expect(org.logo.url).toBe(`${BASE}/brand/logo-primary.png`);
  expect(org.address.addressCountry).toBe('IN');
  expect(org.hasOfferCatalog.itemListElement.map((o) => o.itemOffered.name)).toHaveLength(6);
  expect(org).not.toHaveProperty('sameAs');
  expect(org).not.toHaveProperty('email');
});

test('contact details flow into the organisation only when supplied', () => {
  const [org] = ofType('Organization', { email: 'hi@example.com', phone: '+91 1', instagram: 'https://instagram.com/x', linkedin: '' });
  expect(org.email).toBe('hi@example.com');
  expect(org.telephone).toBe('+91 1');
  expect(org.sameAs).toEqual(['https://instagram.com/x']);
});

test('each reel is a VideoObject with the fields Google asks for', () => {
  const videos = ofType('VideoObject');
  expect(videos).toHaveLength(3);
  for (const v of videos) {
    expect(v.name).toBeTruthy();
    expect(v.description).toBeTruthy();
    expect(v.thumbnailUrl).toMatch(new RegExp(`^${BASE}/reels/.+\\.jpg$`));
    expect(v.contentUrl).toMatch(new RegExp(`^${BASE}/reels/reel-\\d\\.mp4$`));
    expect(v.uploadDate).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(v.duration).toMatch(/^PT\d+S$/);
  }
});

test('the graph also has the website, the page, the portfolio and the FAQ', () => {
  const types = graph().map((n) => n['@type']);
  expect(types).toEqual(expect.arrayContaining(['WebSite', 'WebPage', 'ItemList', 'FAQPage']));
  const [list] = ofType('ItemList');
  expect(list.itemListElement.map((i) => i.item.name)).toEqual(['The Roast Room', 'Frame Rush Studio', 'HireSense']);
  const [faqPage] = ofType('FAQPage');
  expect(faqPage.mainEntity).toHaveLength(5);
});

test('serialised JSON-LD cannot close its script tag', () => {
  const out = serializeJsonLd({ text: '</script><script>alert(1)</script>' });
  expect(out).not.toContain('<');
  expect(JSON.parse(out).text).toBe('</script><script>alert(1)</script>');
});
