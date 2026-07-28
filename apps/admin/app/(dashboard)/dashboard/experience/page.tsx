import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { PlaceholderPage } from '../../../../components/pages/placeholder-page';
import { getAdminNavItemBySegment } from '../../../../lib/navigation';

const navItem = getAdminNavItemBySegment('experience');

export const metadata: Metadata = {
  title: 'Experience — Atlas Admin',
};

export default function ExperiencePage(): ReactElement {
  return (
    <PlaceholderPage
      description={
        navItem?.description ??
        'Experience management will be available in a future milestone.'
      }
      title="Experience"
    />
  );
}
