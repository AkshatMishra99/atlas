import type { ReactElement } from 'react';

import { PageLoader } from '../../../../components/loading';

export default function ExperienceLoading(): ReactElement {
  return <PageLoader label="Loading experience" />;
}
