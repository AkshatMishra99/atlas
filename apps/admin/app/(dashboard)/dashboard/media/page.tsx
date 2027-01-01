import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { EmptyState } from '../../../../components/feedback';
import { PageError } from '../../../../components/feedback/errors';
import { MediaLibrary } from '../../../../components/media/media-library';
import { getMediaLibrary, isActionSuccess } from '../../../../lib/actions';

export const metadata: Metadata = {
  title: 'Media — Atlas Admin',
};

export default async function MediaPage(): Promise<ReactElement> {
  const result = await getMediaLibrary({});

  if (!isActionSuccess(result)) {
    return <PageError message={result.error.message} title="Unable to load media" />;
  }

  if (!result.data.configured) {
    return (
      <EmptyState
        description="Set BLOB_READ_WRITE_TOKEN (from a Vercel Blob store) in the admin environment to enable uploads."
        title="Uploads are not set up"
      />
    );
  }

  return <MediaLibrary items={result.data.items} truncated={result.data.truncated} />;
}
