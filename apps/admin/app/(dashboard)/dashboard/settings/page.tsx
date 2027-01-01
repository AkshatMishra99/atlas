import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { PageError } from '../../../../components/feedback/errors';
import { SettingsForm } from '../../../../components/settings/settings-form';
import { getProfile, getSiteSettings, isActionSuccess } from '../../../../lib/actions';

export const metadata: Metadata = {
  title: 'Settings — Atlas Admin',
};

export default async function SettingsPage(): Promise<ReactElement> {
  const [settingsResult, profileResult] = await Promise.all([getSiteSettings({}), getProfile({})]);

  if (!isActionSuccess(settingsResult)) {
    return <PageError message={settingsResult.error.message} title="Unable to load settings" />;
  }

  const profile = isActionSuccess(profileResult) ? profileResult.data : null;

  return (
    <SettingsForm
      fallbackDescription={profile?.valueProposition ?? ''}
      fallbackTitle={profile ? `${profile.name} — Portfolio` : 'Portfolio'}
      initialSettings={settingsResult.data}
    />
  );
}
