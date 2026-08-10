import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { EmptyState } from '../../../../components/feedback';
import { PageError } from '../../../../components/feedback/errors';
import { ProfileForm } from '../../../../components/profile/profile-form';
import { getProfile, isActionSuccess } from '../../../../lib/actions';

export const metadata: Metadata = {
  title: 'Profile — Atlas Admin',
};

export default async function ProfilePage(): Promise<ReactElement> {
  const result = await getProfile({});

  if (!isActionSuccess(result)) {
    if (result.error.code === 'NOT_FOUND') {
      return (
        <EmptyState
          description={
            result.error.message ||
            'Seed a Profile record to begin editing. Atlas uses a single-profile editor — create and delete are not available in the UI.'
          }
          title="No profile found"
        />
      );
    }

    return (
      <PageError
        message={result.error.message}
        title="Unable to load profile"
      />
    );
  }

  return <ProfileForm initialProfile={result.data} />;
}
