import type { ReactElement } from 'react';

import { PageLoader } from '../../../../components/loading';

export default function ProjectsLoading(): ReactElement {
  return <PageLoader label="Loading projects" />;
}
