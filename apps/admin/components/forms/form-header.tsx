import type { ReactElement, ReactNode } from 'react';

import { Stack } from '@atlas/ui/layout';

export interface FormHeaderProps {
  readonly title: string;
  readonly description?: string;
  readonly actions?: ReactNode;
}

export function FormHeader({
  title,
  description,
  actions,
}: FormHeaderProps): ReactElement {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <Stack gap={2}>
        <h1 className="text-2xl font-semibold tracking-tight text-text-primary">
          {title}
        </h1>
        {description ? (
          <p className="max-w-2xl text-sm text-text-secondary">{description}</p>
        ) : null}
      </Stack>
      {actions ? <div className="shrink-0">{actions}</div> : null}
    </header>
  );
}
