import type { ReactElement } from 'react';

import { ErrorPage } from '../components/pages/error-page';

export default function NotFoundPage(): ReactElement {
  return (
    <ErrorPage
      actionHref="/dashboard"
      actionLabel="Go to dashboard"
      description="The page you requested could not be found."
      title="Page not found"
    />
  );
}
