import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { PlaceholderPage } from '../../../../components/pages/placeholder-page';
import { getAdminNavItemBySegment } from '../../../../lib/navigation';

const navItem = getAdminNavItemBySegment('media');

export const metadata: Metadata = {
  title: 'Media — Atlas Admin',
};

export default function MediaPage(): ReactElement {
  return (
    <PlaceholderPage
      description={
        navItem?.description ??
        'Media management will be available in a future milestone.'
      }
      title="Media"
    />
  );
}
