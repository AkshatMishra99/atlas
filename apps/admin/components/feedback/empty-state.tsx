import type { ReactElement, ReactNode } from 'react';

import { Button } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

export interface EmptyStateProps {
  readonly title: string;
  readonly description?: string;
  readonly actionLabel?: string;
  readonly onAction?: () => void;
  readonly icon?: ReactNode;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}: EmptyStateProps): ReactElement {
  return (
    <div className="rounded-lg border border-dashed border-border-default bg-surface-secondary px-6 py-12 text-center">
      <Stack align="center" gap={4}>
        {icon ? (
          <div aria-hidden="true" className="text-text-secondary">
            {icon}
          </div>
        ) : null}
        <Stack align="center" gap={2}>
          <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
          {description ? (
            <p className="max-w-md text-sm text-text-secondary">{description}</p>
          ) : null}
        </Stack>
        {actionLabel && onAction ? (
          <Button type="button" variant="secondary" onClick={onAction}>
            {actionLabel}
          </Button>
        ) : null}
      </Stack>
    </div>
  );
}
