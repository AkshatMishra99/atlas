import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { ExperienceList } from '../../../../components/experience/experience-list';
import { PageError } from '../../../../components/feedback/errors';
import { getExperiences, isActionSuccess } from '../../../../lib/actions';

export const metadata: Metadata = {
  title: 'Experience — Atlas Admin',
};

export default async function ExperiencePage(): Promise<ReactElement> {
  const result = await getExperiences({});

  if (!isActionSuccess(result)) {
    return (
      <PageError
        message={result.error.message}
        title="Unable to load experience"
      />
    );
  }

  return <ExperienceList initialExperiences={result.data} />;
}
