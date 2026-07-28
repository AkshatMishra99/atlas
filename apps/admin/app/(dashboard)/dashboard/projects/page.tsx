import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { PlaceholderPage } from '../../../../components/pages/placeholder-page';
import { getAdminNavItemBySegment } from '../../../../lib/navigation';

const navItem = getAdminNavItemBySegment('projects');

export const metadata: Metadata = {
  title: 'Projects — Atlas Admin',
};

export default function ProjectsPage(): ReactElement {
  return (
    <PlaceholderPage
      description={
        navItem?.description ??
        'Project management will be available in a future milestone.'
      }
      title="Projects"
    />
  );
}
