import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { PlaceholderPage } from '../../../../components/pages/placeholder-page';
import { getAdminNavItemBySegment } from '../../../../lib/navigation';

const navItem = getAdminNavItemBySegment('skills');

export const metadata: Metadata = {
  title: 'Skills — Atlas Admin',
};

export default function SkillsPage(): ReactElement {
  return (
    <PlaceholderPage
      description={
        navItem?.description ??
        'Skills management will be available in a future milestone.'
      }
      title="Skills"
    />
  );
}
