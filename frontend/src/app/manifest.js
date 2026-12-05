export const dynamic = 'force-static';

import { SITE_NAME, SITE_DESCRIPTION } from '../lib/seo';

export default function manifest() {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    // manifests need literal colours: ivory and ink from tokens.css
    background_color: '#F4EEE2',
    theme_color: '#0F131B',
    icons: [
      { src: '/favicon.png', sizes: '32x32', type: 'image/png' },
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/c-mark.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
