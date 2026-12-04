import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { copy, services, work, reels, process as steps, intro, tools, faq } from '../src/content';
import { CONTACT } from '../src/config';

const strings = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []);

test('six services in the guide order, three tags each', () => {
  expect(services.map((s) => s.title)).toEqual([
    'Software development', 'AI & automation', 'Digital marketing',
    'Branding & design', 'Video & creative', 'Packaging & communication',
  ]);
  expect(services.map((s) => s.tone)).toEqual(['purple', 'ink', 'orange', 'pink', 'violet', 'ivory']);
  services.forEach((s) => expect(s.tags).toHaveLength(3));
});

test('selected work is Roast Room (client) then Frame Rush and HireSense (in-house)', () => {
  expect(work.map(({ id, name, kind, status, monogram }) => [id, name, kind, status, monogram])).toEqual([
    ['C-01', 'The Roast Room', 'client', 'completed', 'RR'],
    ['C-02', 'Frame Rush Studio', 'internal', 'completed', 'FR'],
    ['C-03', 'HireSense', 'internal', 'in-progress', 'H.'],
  ]);
});

test('three reels with ids 01 to 03', () => {
  expect(reels.map((r) => r.id)).toEqual(['01', '02', '03']);
});

test('brand lines are used exactly', () => {
  expect(copy.tagline).toBe('Ideas. Identity. Impact.');
  expect(copy.promise).toBe('One team. Idea to impact.');
  expect(copy.closing).toBe("Built for what's next.");
});

test('copy follows the voice rules', () => {
  const all = strings({ copy, services, work, steps, intro, tools, faq });
  for (const s of all) {
    expect(s).not.toMatch(/revolutionary|world-class|cutting-edge|unlock|supercharge/i);
    expect(s).not.toMatch(/[—–!]/);
  }
});

test.each(['servicesHeadline', 'workHeadline', 'reelsHeadline'])('%s is 2 to 6 words ending in a full stop', (k) => {
  const words = copy[k].trim().split(/\s+/);
  expect(words.length).toBeGreaterThanOrEqual(2);
  expect(words.length).toBeLessThanOrEqual(6);
  expect(copy[k]).toMatch(/\.$/);
});

test('every screenshot has alt text and every link is https', () => {
  for (const w of work) {
    if (w.image) expect(w.imageAlt?.trim()).toBeTruthy();
    if (w.url) expect(w.url).toMatch(/^https:\/\//);
  }
});

test('every referenced asset exists in public/', () => {
  const paths = [...work.map((w) => w.image), ...reels.flatMap((r) => [r.video, r.preview, r.poster, r.captions])].filter(Boolean);
  expect(paths.length).toBeGreaterThan(0);
  for (const p of paths) expect(existsSync(resolve(__dirname, '../public', p)), p).toBe(true);
});

test('every service lists four deliverables', () => {
  services.forEach((s) => expect(s.deliverables).toHaveLength(4));
});

test('the studio intro has a short headline and three pillars', () => {
  expect(intro.headline.split(/\s+/).length).toBeLessThanOrEqual(6);
  expect(intro.headline).toMatch(/\.$/);
  expect(intro.pillars.map((p) => p.title)).toEqual(['Strategy', 'Design', 'Engineering']);
});

test('tools come in Build, Design, Motion and AI groups', () => {
  expect(tools.map((g) => g.group)).toEqual(['Build', 'Design', 'Motion', 'AI']);
  tools.forEach((g) => expect(g.items.length).toBeGreaterThan(0));
});

test('five FAQ entries, each a question with an answer', () => {
  expect(faq).toHaveLength(5);
  faq.forEach((f) => { expect(f.q).toMatch(/\?$/); expect(f.a.length).toBeGreaterThan(10); });
});

test('FAQ answers make no unconfirmed numeric claims', () => {
  faq.forEach((f) => expect(f.a).not.toMatch(/\d/));
});

test('each website has a full-page capture with its height for the live preview', () => {
  work.forEach((w) => {
    expect(w.capture).toMatch(/^work\/.+-full\.jpg$/);
    expect(w.captureHeight).toBeGreaterThan(1000);
    expect(existsSync(resolve(__dirname, '../public', w.capture))).toBe(true);
  });
});

test('contact details are optional strings', () => {
  expect(Object.keys(CONTACT)).toEqual(['email', 'phone', 'instagram', 'linkedin']);
  Object.values(CONTACT).forEach((v) => expect(typeof v).toBe('string'));
});
