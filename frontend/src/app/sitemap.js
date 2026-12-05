export const dynamic = 'force-static';

import { siteUrl } from '../lib/seo';
import { work, reels } from '../content';

export default function sitemap() {
  const base = siteUrl();
  const images = [...work.map((w) => w.image), ...reels.map((r) => r.poster)].filter(Boolean).map((p) => `${base}/${p}`);
  return [{ url: `${base}/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 1, images }];
}
