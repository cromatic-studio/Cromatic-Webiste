import { PAGES, pageMetadata } from '../../lib/seo';
import Page from '../../components/Page';
import Reels from '../../components/Reels';

export const metadata = pageMetadata(PAGES.reels);

export default function ReelsPage() {
  return (
    <Page>
      <Reels as="h1" />
    </Page>
  );
}
