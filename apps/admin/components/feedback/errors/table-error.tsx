import type { ReactElement } from 'react';

import { Callout } from '@atlas/ui';

export interface TableErrorProps {
  readonly title?: string;
  readonly message: string;
  readonly onRetry?: () => void;
}

export function TableError({
  title = 'Unable to load records',
  message,
  onRetry,
}: TableErrorProps): ReactElement {
  return (
    <Callout role="alert" variant="danger">
      <Callout.Title>{title}</Callout.Title>
      <Callout.Description>{message}</Callout.Description>
      {onRetry ? (
        <button
          className="mt-3 text-sm font-medium text-accent-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary"
          type="button"
          onClick={onRetry}
        >
          Try again
        </button>
      ) : null}
    </Callout>
  );
}
