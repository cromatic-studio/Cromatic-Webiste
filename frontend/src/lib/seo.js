import { copy, services, work, reels, faq } from '../content';
import { CONTACT } from '../config';

export const SITE_NAME = 'Cromatic';
export const SITE_TITLE = 'Cromatic | Software, AI, Branding and Video Studio in India';
export const SITE_DESCRIPTION = 'Cromatic is a creative and technology studio in India building websites, software, AI automation, brands, marketing and video, from first sketch to launch.';
// date the reels were published on this site
const REELS_PUBLISHED = '2026-12-04T00:00:00+05:30';

// Standalone pages, one per nav link (titles get " · Cromatic" appended by the layout template)
export const PAGES = {
  services: { path: '/services', title: 'Software, AI, Marketing and Branding Services', description: 'Software development, AI and automation, digital marketing, branding, video and packaging from one studio in India. See what each service includes.' },
  work: { path: '/work', title: 'Our Work: Websites and AI Products', description: 'Selected Cromatic projects: a 3D coffee-roaster website, a motion studio site and an AI recruitment platform, with live links and full-page previews.' },
  reels: { path: '/reels', title: 'Reels and Video Editing Studio in India', description: 'Short-form reels and edits by Cromatic, a video and creative studio in India. Tap a reel to watch it with sound.' },
  faq: { path: '/faq', title: 'FAQ: Process, Pricing and Timelines', description: 'Answers to common questions about working with Cromatic: how a project starts, timelines, pricing and working with clients outside India.' },
};

// Production URL: SITE_URL, else Netlify's URL, else Vercel's production domain
export function siteUrl(env = process.env) {
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return (env.SITE_URL || env.URL || vercel || 'http://localhost:3000').replace(/\/+$/, '');
}

export function buildMetadata(env = process.env) {
  const verification = {
    ...(env.GOOGLE_SITE_VERIFICATION && { google: env.GOOGLE_SITE_VERIFICATION }),
    ...(env.BING_SITE_VERIFICATION && { other: { 'msvalidate.01': env.BING_SITE_VERIFICATION } }),
  };
  return {
    metadataBase: new URL(siteUrl(env)),
    title: { default: SITE_TITLE, template: `%s · ${SITE_NAME}` },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: '/' }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: 'technology',
    alternates: { canonical: '/' },
    openGraph: { type: 'website', locale: 'en_IN', url: '/', siteName: SITE_NAME, title: SITE_TITLE, description: SITE_DESCRIPTION },
    twitter: { card: 'summary_large_image', title: SITE_TITLE, description: SITE_DESCRIPTION },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    },
    icons: { icon: '/favicon.png', apple: '/icon-192.png' },
    ...(Object.keys(verification).length > 0 && { verification }),
  };
}

// Same card as app/opengraph-image.png; repeated here because a page's own openGraph drops the layout's image
const CARD_ALT = 'Cromatic: Ideas. Identity. Impact. Creative and technology studio in India for software, AI, branding and video.';

// Per-page metadata: own title, description, canonical and social cards
export function pageMetadata({ path, title, description }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'en_IN', url: path, siteName: SITE_NAME, title: `${title} · ${SITE_NAME}`, description, images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: CARD_ALT }] },
    twitter: { card: 'summary_large_image', title: `${title} · ${SITE_NAME}`, description, images: [{ url: '/twitter-image.png', alt: CARD_ALT }] },
  };
}

// schema.org graph for the home page
export function buildJsonLd({ base = siteUrl(), contact = CONTACT } = {}) {
  const abs = (path) => `${base}/${path.replace(/^\//, '')}`;
  const ids = { org: `${base}/#organization`, site: `${base}/#website`, page: `${base}/#webpage` };
  const socials = [contact.instagram, contact.linkedin].filter(Boolean);

  const organization = {
    '@type': 'Organization',
    '@id': ids.org,
    name: SITE_NAME,
    url: `${base}/`,
    logo: { '@type': 'ImageObject', url: abs('brand/logo-primary.png') },
    description: SITE_DESCRIPTION,
    slogan: copy.tagline,
    address: { '@type': 'PostalAddress', addressCountry: 'IN' },
    knowsAbout: services.flatMap((s) => s.tags),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.desc } })),
    },
    ...(contact.email && { email: contact.email }),
    ...(contact.phone && { telephone: contact.phone }),
    ...(socials.length > 0 && { sameAs: socials }),
  };

  const videos = reels.filter((r) => r.video).map((r) => ({
    '@type': 'VideoObject',
    name: r.title ?? `${SITE_NAME} reel ${r.id}`,
    description: r.desc ?? `${r.title ?? `Reel ${r.id}`}: a short-form video edit by ${SITE_NAME}.`,
    thumbnailUrl: abs(r.poster),
    contentUrl: abs(r.video),
    uploadDate: REELS_PUBLISHED,
    duration: r.duration,
    publisher: { '@id': ids.org },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      { '@type': 'WebSite', '@id': ids.site, url: `${base}/`, name: SITE_NAME, description: SITE_DESCRIPTION, inLanguage: 'en', publisher: { '@id': ids.org } },
      { '@type': 'WebPage', '@id': ids.page, url: `${base}/`, name: SITE_TITLE, description: SITE_DESCRIPTION, inLanguage: 'en', isPartOf: { '@id': ids.site }, about: { '@id': ids.org } },
      ...videos,
      {
        '@type': 'ItemList',
        '@id': `${base}/#work`,
        name: 'Selected work',
        itemListElement: work.map((w, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: { '@type': 'CreativeWork', name: w.name, description: w.desc, url: w.url, image: abs(w.image), creator: { '@id': ids.org } },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${base}/#faq`,
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
}

// JSON for a <script type="application/ld+json">, with "<" escaped so it cannot close the tag
export const serializeJsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c');
