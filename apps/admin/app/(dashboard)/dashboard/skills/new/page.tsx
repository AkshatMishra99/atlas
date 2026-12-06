import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { SkillForm } from '../../../../../components/skills/skill-form';
import { getSkills, isActionSuccess } from '../../../../../lib/actions';

export const metadata: Metadata = {
  title: 'Create skill — Atlas Admin',
};

export default async function NewSkillPage(): Promise<ReactElement> {
  const result = await getSkills({});
  const defaultDisplayOrder = isActionSuccess(result)
    ? result.data.reduce((max, skill) => Math.max(max, skill.displayOrder), -1) +
      1
    : 0;

  return <SkillForm defaultDisplayOrder={defaultDisplayOrder} />;
}
