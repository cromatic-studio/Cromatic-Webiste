export const dynamic = 'force-static';

import { siteUrl, PAGES } from '../lib/seo';
import { work, reels } from '../content';

export default function sitemap() {
  const base = siteUrl();
  const images = [...work.map((w) => w.image), ...reels.map((r) => r.poster)].filter(Boolean).map((p) => `${base}/${p}`);
  const pages = Object.values(PAGES).map((p) => ({ url: `${base}${p.path}`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 }));
  return [{ url: `${base}/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 1, images }, ...pages];
}
