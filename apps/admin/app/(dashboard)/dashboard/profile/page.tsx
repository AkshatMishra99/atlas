import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { EmptyState } from '../../../../components/feedback';
import { PageError } from '../../../../components/feedback/errors';
import { ContactForm } from '../../../../components/profile/contact-form';
import { ProfileForm } from '../../../../components/profile/profile-form';
import { getContact, getProfile, isActionSuccess } from '../../../../lib/actions';

export const metadata: Metadata = {
  title: 'Profile — Atlas Admin',
};

export default async function ProfilePage(): Promise<ReactElement> {
  const [result, contactResult] = await Promise.all([getProfile({}), getContact({})]);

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

  return (
    <div className="flex flex-col gap-12">
      <ProfileForm initialProfile={result.data} />
      {isActionSuccess(contactResult) ? (
        <ContactForm initialContact={contactResult.data} />
      ) : (
        <PageError message={contactResult.error.message} title="Unable to load contact details" />
      )}
    </div>
  );
}
