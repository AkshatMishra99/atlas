import Link from 'next/link';
import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { Button } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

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
    >
      <Stack gap={3}>
        <p className="text-sm text-text-secondary">
          Platform engineers can review the reusable CMS foundation components
          used by future content modules.
        </p>
        <Button asChild variant="secondary">
          <Link href="/dashboard/cms-foundation">Open CMS foundation showcase</Link>
        </Button>
      </Stack>
    </PlaceholderPage>
  );
}
