import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { EmptyState } from '../../../../../components/feedback';
import { PageError } from '../../../../../components/feedback/errors';
import { SkillForm } from '../../../../../components/skills/skill-form';
import { getSkill, isActionSuccess } from '../../../../../lib/actions';

interface SkillEditPageProps {
  readonly params: Promise<{ readonly id: string }>;
}

export async function generateMetadata({
  params,
}: SkillEditPageProps): Promise<Metadata> {
  const { id } = await params;
  const result = await getSkill({ id });

  if (!isActionSuccess(result)) {
    return {
      title: 'Skill — Atlas Admin',
    };
  }

  return {
    title: `${result.data.name} — Atlas Admin`,
  };
}

export default async function SkillEditPage({
  params,
}: SkillEditPageProps): Promise<ReactElement> {
  const { id } = await params;
  const result = await getSkill({ id });

  if (!isActionSuccess(result)) {
    if (result.error.code === 'NOT_FOUND') {
      return (
        <EmptyState
          description="This skill does not exist or has already been deleted."
          title="Skill not found"
        />
      );
    }

    return (
      <PageError message={result.error.message} title="Unable to load skill" />
    );
  }

  return <SkillForm initialSkill={result.data} />;
}
