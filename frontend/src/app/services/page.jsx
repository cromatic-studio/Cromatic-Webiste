import { PAGES, pageMetadata } from '../../lib/seo';
import Page from '../../components/Page';
import Services from '../../components/Services';

export const metadata = pageMetadata(PAGES.services);

export default function ServicesPage() {
  return (
    <Page>
      <Services as="h1" />
    </Page>
  );
}
