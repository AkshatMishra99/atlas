import type { ReactElement } from 'react';

import { Stack } from '@atlas/ui/layout';

import { Skeleton } from './skeleton';

export interface PageLoaderProps {
  readonly label?: string;
}

export function PageLoader({
  label = 'Loading page',
}: PageLoaderProps): ReactElement {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="flex min-h-64 items-center justify-center"
      role="status"
    >
      <Stack align="center" gap={4}>
        <Skeleton className="size-10 rounded-full" />
        <p className="text-sm text-text-secondary">{label}</p>
      </Stack>
    </div>
  );
}
