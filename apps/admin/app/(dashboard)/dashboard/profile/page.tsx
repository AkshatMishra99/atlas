import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { PlaceholderPage } from '../../../../components/pages/placeholder-page';
import { getAdminNavItemBySegment } from '../../../../lib/navigation';

const navItem = getAdminNavItemBySegment('profile');

export const metadata: Metadata = {
  title: 'Profile — Atlas Admin',
};

export default function ProfilePage(): ReactElement {
  return (
    <PlaceholderPage
      description={
        navItem?.description ??
        'Profile management will be available in a future milestone.'
      }
      title="Profile"
    />
  );
}
