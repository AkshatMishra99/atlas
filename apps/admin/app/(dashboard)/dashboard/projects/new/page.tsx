import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { ProjectForm } from '../../../../../components/projects/project-form';
import { getProjects, isActionSuccess } from '../../../../../lib/actions';

export const metadata: Metadata = {
  title: 'Create project — Atlas Admin',
};

export default async function NewProjectPage(): Promise<ReactElement> {
  const result = await getProjects({});
  const defaultDisplayOrder = isActionSuccess(result)
    ? result.data.reduce(
        (max, project) => Math.max(max, project.displayOrder),
        -1,
      ) + 1
    : 0;

  return <ProjectForm defaultDisplayOrder={defaultDisplayOrder} />;
}
