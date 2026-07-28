import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { ErrorPage } from '../../components/pages/error-page';

export const metadata: Metadata = {
  title: 'Unauthorized — Atlas Admin',
};

export default function UnauthorizedPage(): ReactElement {
  return (
    <ErrorPage
      actionHref="/login"
      actionLabel="Return to sign in"
      description="You do not have permission to access this resource."
      title="Unauthorized"
    />
  );
}
