import { PAGES, pageMetadata } from '../../lib/seo';
import Page from '../../components/Page';
import Faq from '../../components/Faq';

export const metadata = pageMetadata(PAGES.faq);

export default function FaqPage() {
  return (
    <Page>
      <Faq as="h1" />
    </Page>
  );
}
