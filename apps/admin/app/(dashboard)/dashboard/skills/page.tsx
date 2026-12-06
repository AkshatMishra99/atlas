import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { PageError } from '../../../../components/feedback/errors';
import { SkillList } from '../../../../components/skills/skill-list';
import { getSkills, isActionSuccess } from '../../../../lib/actions';

export const metadata: Metadata = {
  title: 'Skills — Atlas Admin',
};

export default async function SkillsPage(): Promise<ReactElement> {
  const result = await getSkills({});

  if (!isActionSuccess(result)) {
    return (
      <PageError
        message={result.error.message}
        title="Unable to load skills"
      />
    );
  }

  return <SkillList initialSkills={result.data} />;
}
