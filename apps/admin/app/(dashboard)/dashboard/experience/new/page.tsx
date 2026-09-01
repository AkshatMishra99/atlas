import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { ExperienceForm } from '../../../../../components/experience/experience-form';
import { getExperiences, isActionSuccess } from '../../../../../lib/actions';

export const metadata: Metadata = {
  title: 'Create experience — Atlas Admin',
};

export default async function NewExperiencePage(): Promise<ReactElement> {
  const result = await getExperiences({});
  const defaultDisplayOrder = isActionSuccess(result)
    ? result.data.reduce(
        (max, experience) => Math.max(max, experience.displayOrder),
        -1,
      ) + 1
    : 0;

  return <ExperienceForm defaultDisplayOrder={defaultDisplayOrder} />;
}
