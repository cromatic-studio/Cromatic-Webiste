import { PAGES, pageMetadata } from '../../lib/seo';
import Page from '../../components/Page';
import Work from '../../components/Work';

export const metadata = pageMetadata(PAGES.work);

export default function WorkPage() {
  return (
    <Page>
      <Work as="h1" />
    </Page>
  );
}
