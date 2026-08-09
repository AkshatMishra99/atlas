import type { ReactElement } from 'react';

import { Stack } from '@atlas/ui/layout';

import { Skeleton } from './skeleton';

export function SkeletonForm(): ReactElement {
  return (
    <div aria-busy="true" aria-label="Loading form" role="status">
      <Stack gap={6}>
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-full max-w-xl" />
        <Stack gap={4}>
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-10 w-32" />
        </Stack>
      </Stack>
    </div>
  );
}
