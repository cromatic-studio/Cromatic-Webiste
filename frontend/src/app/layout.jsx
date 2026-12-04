import { Poppins, DM_Mono } from 'next/font/google';
import { buildMetadata } from '../lib/seo';
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/motion.css';
import '../styles/atmosphere.css';
import '../styles/sections.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-poppins', display: 'swap' });
const dmMono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-dm-mono', display: 'swap' });

export const metadata = buildMetadata();

export const viewport = { themeColor: '#0F131B' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${dmMono.variable}`} suppressHydrationWarning>
      <head>
        {/* reveal animations hide content only once JS runs; if the app never hydrates, show everything after 4 s */}
        <script dangerouslySetInnerHTML={{ __html: "var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!d.classList.contains('hydrated'))d.classList.remove('js')},4000)" }} />
        <script dangerouslySetInnerHTML={{ __html: "if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js'))" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
