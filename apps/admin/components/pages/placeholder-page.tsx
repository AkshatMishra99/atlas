import type { ReactElement, ReactNode } from 'react';

import { Stack } from '@atlas/ui/layout';

interface PlaceholderPageProps {
  readonly title: string;
  readonly description: string;
  readonly children?: ReactNode;
}

export function PlaceholderPage({
  title,
  description,
  children,
}: PlaceholderPageProps): ReactElement {
  return (
    <section aria-labelledby="placeholder-heading">
      <Stack gap={3}>
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-text-secondary">
            Coming soon
          </p>
          <h1
            className="mt-2 text-3xl font-semibold tracking-tight text-text-primary"
            id="placeholder-heading"
          >
            {title}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-text-secondary">
            {description}
          </p>
        </div>
        {children}
      </Stack>
    </section>
  );
}
