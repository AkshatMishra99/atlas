import type { ReactElement } from 'react';

import { cn } from '@atlas/ui';

export interface SkeletonProps {
  readonly className?: string;
}

export function Skeleton({ className }: SkeletonProps): ReactElement {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse rounded-md bg-surface-secondary motion-reduce:animate-none',
        className,
      )}
    />
  );
}
