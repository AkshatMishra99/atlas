import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { PlaceholderPage } from '../../../../components/pages/placeholder-page';
import { getAdminNavItemBySegment } from '../../../../lib/navigation';

const navItem = getAdminNavItemBySegment('blog');

export const metadata: Metadata = {
  title: 'Blog — Atlas Admin',
};

export default function BlogPage(): ReactElement {
  return (
    <PlaceholderPage
      description={
        navItem?.description ??
        'Blog management will be available in a future milestone.'
      }
      title="Blog"
    />
  );
}
