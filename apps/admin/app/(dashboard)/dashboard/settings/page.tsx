import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { PlaceholderPage } from '../../../../components/pages/placeholder-page';
import { getAdminNavItemBySegment } from '../../../../lib/navigation';

const navItem = getAdminNavItemBySegment('settings');

export const metadata: Metadata = {
  title: 'Settings — Atlas Admin',
};

export default function SettingsPage(): ReactElement {
  return (
    <PlaceholderPage
      description={
        navItem?.description ??
        'Settings management will be available in a future milestone.'
      }
      title="Settings"
    />
  );
}
