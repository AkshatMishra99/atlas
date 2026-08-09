import type { ReactElement } from 'react';

import { Stack } from '@atlas/ui/layout';

import { Skeleton } from './skeleton';

export interface SkeletonTableProps {
  readonly columns?: number;
  readonly rows?: number;
}

export function SkeletonTable({
  columns = 4,
  rows = 5,
}: SkeletonTableProps): ReactElement {
  return (
    <div aria-busy="true" aria-label="Loading table" role="status">
      <Stack gap={3}>
        <Skeleton className="h-10 w-full" />
        {Array.from({ length: rows }, (_, rowIndex) => (
          <div
            className="grid gap-3"
            key={`skeleton-row-${rowIndex}`}
            style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: columns }, (_, columnIndex) => (
              <Skeleton
                className="h-8 w-full"
                key={`skeleton-cell-${rowIndex}-${columnIndex}`}
              />
            ))}
          </div>
        ))}
      </Stack>
    </div>
  );
}
