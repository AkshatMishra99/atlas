import type { ReactElement } from 'react';

import { Label } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

interface SectionHeadingProps {
  readonly id: string;
  readonly label: string;
  readonly title: string;
  readonly description?: string;
}

export function SectionHeading({
  id,
  label,
  title,
  description,
}: SectionHeadingProps): ReactElement {
  return (
    <Stack gap={4}>
      <Label tone="accent">{label}</Label>
      <h2
        className="font-heading text-2xl font-bold leading-tight tracking-tight text-text-primary md:text-3xl lg:text-4xl"
        id={id}
      >
        {title}
      </h2>
      {description ? (
        <p className="max-w-prose font-body text-lg leading-relaxed text-text-secondary">
          {description}
        </p>
      ) : null}
    </Stack>
  );
}
