import type { ReactElement } from 'react';

import { PageLoader } from '../../../../components/loading';

export default function SkillsLoading(): ReactElement {
  return <PageLoader label="Loading skills" />;
}
