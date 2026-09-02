import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { EmptyState } from '../../../../../components/feedback';
import { PageError } from '../../../../../components/feedback/errors';
import { ProjectForm } from '../../../../../components/projects/project-form';
import { getProject, isActionSuccess } from '../../../../../lib/actions';

interface ProjectEditPageProps {
  readonly params: Promise<{ readonly id: string }>;
}

export async function generateMetadata({
  params,
}: ProjectEditPageProps): Promise<Metadata> {
  const { id } = await params;
  const result = await getProject({ id });

  if (!isActionSuccess(result)) {
    return {
      title: 'Project — Atlas Admin',
    };
  }

  return {
    title: `${result.data.title} — Atlas Admin`,
  };
}

export default async function ProjectEditPage({
  params,
}: ProjectEditPageProps): Promise<ReactElement> {
  const { id } = await params;
  const result = await getProject({ id });

  if (!isActionSuccess(result)) {
    if (result.error.code === 'NOT_FOUND') {
      return (
        <EmptyState
          description="This project does not exist or has already been deleted."
          title="Project not found"
        />
      );
    }

    return (
      <PageError
        message={result.error.message}
        title="Unable to load project"
      />
    );
  }

  return <ProjectForm initialProject={result.data} />;
}
