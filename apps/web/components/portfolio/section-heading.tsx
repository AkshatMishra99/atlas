import type { ReactElement } from 'react';

import { Stack } from '@atlas/ui/layout';

interface SectionHeadingProps {
  readonly id: string;
  readonly title: string;
  readonly description?: string;
}

export function SectionHeading({
  id,
  title,
  description,
}: SectionHeadingProps): ReactElement {
  return (
    <Stack gap={3}>
      <h2
        className="font-heading text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-text-primary md:text-4xl"
        id={id}
      >
        {title}
      </h2>
      {description ? (
        <p className="max-w-[60ch] font-body text-base leading-relaxed text-text-secondary md:text-lg">
          {description}
        </p>
      ) : null}
    </Stack>
  );
}
