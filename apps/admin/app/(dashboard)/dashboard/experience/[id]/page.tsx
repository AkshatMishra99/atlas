import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { ExperienceForm } from '../../../../../components/experience/experience-form';
import { EmptyState } from '../../../../../components/feedback';
import { PageError } from '../../../../../components/feedback/errors';
import { getExperience, isActionSuccess } from '../../../../../lib/actions';

interface ExperienceEditPageProps {
  readonly params: Promise<{ readonly id: string }>;
}

export async function generateMetadata({
  params,
}: ExperienceEditPageProps): Promise<Metadata> {
  const { id } = await params;
  const result = await getExperience({ id });

  if (!isActionSuccess(result)) {
    return {
      title: 'Experience — Atlas Admin',
    };
  }

  return {
    title: `${result.data.role} at ${result.data.company} — Atlas Admin`,
  };
}

export default async function ExperienceEditPage({
  params,
}: ExperienceEditPageProps): Promise<ReactElement> {
  const { id } = await params;
  const result = await getExperience({ id });

  if (!isActionSuccess(result)) {
    if (result.error.code === 'NOT_FOUND') {
      return (
        <EmptyState
          description="This experience entry does not exist or has already been deleted."
          title="Experience not found"
        />
      );
    }

    return (
      <PageError
        message={result.error.message}
        title="Unable to load experience"
      />
    );
  }

  return <ExperienceForm initialExperience={result.data} />;
}
