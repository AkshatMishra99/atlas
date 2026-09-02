import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { PageError } from '../../../../components/feedback/errors';
import { ProjectList } from '../../../../components/projects/project-list';
import { getProjects, isActionSuccess } from '../../../../lib/actions';

export const metadata: Metadata = {
  title: 'Projects — Atlas Admin',
};

export default async function ProjectsPage(): Promise<ReactElement> {
  const result = await getProjects({});

  if (!isActionSuccess(result)) {
    return (
      <PageError
        message={result.error.message}
        title="Unable to load projects"
      />
    );
  }

  return <ProjectList initialProjects={result.data} />;
}
