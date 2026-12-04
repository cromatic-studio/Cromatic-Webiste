import { buildJsonLd, serializeJsonLd } from '../lib/seo';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Intro from '../components/Intro';
import Services from '../components/Services';
import Work from '../components/Work';
import Reels from '../components/Reels';
import Process from '../components/Process';
import Tools from '../components/Tools';
import Faq from '../components/Faq';
import Close from '../components/Close';

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildJsonLd()) }} />
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Services />
        <Work />
        <Reels />
        <Tools />
        <Process />
        <Faq />
        <Close />
      </main>
    </>
  );
}
