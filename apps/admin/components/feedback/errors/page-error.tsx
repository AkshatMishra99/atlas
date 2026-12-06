import type { ReactElement, ReactNode } from 'react';

import { Button } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

export interface PageErrorProps {
  readonly title?: string;
  readonly message: string;
  readonly actionLabel?: string;
  readonly onAction?: () => void;
  readonly children?: ReactNode;
}

export function PageError({
  title = 'Something went wrong',
  message,
  actionLabel = 'Try again',
  onAction,
  children,
}: PageErrorProps): ReactElement {
  return (
    <section
      aria-labelledby="page-error-heading"
      className="mx-auto max-w-xl rounded-lg border border-border-subtle bg-surface-primary p-8 shadow-sm"
    >
      <Stack gap={4}>
        <Stack gap={2}>
          <h1
            className="text-2xl font-semibold text-text-primary"
            id="page-error-heading"
          >
            {title}
          </h1>
          <p className="text-sm text-text-secondary">{message}</p>
        </Stack>
        {children}
        {onAction ? (
          <div>
            <Button type="button" variant="secondary" onClick={onAction}>
              {actionLabel}
            </Button>
          </div>
        ) : null}
      </Stack>
    </section>
  );
}
