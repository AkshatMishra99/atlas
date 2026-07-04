import type { ReactElement, ReactNode } from 'react';

import { Heading, Text } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

export interface ShowcaseSectionProps {
  readonly ariaLabel: string;
  readonly children: ReactNode;
  readonly description: string;
  readonly title: string;
}

export function ShowcaseSection({
  ariaLabel,
  children,
  description,
  title,
}: ShowcaseSectionProps): ReactElement {
  return (
    <Stack aria-label={ariaLabel} as="section" gap={8}>
      <Stack gap={4}>
        <Heading level={2} variant="3xl">
          {title}
        </Heading>
        <Text variant="lg">{description}</Text>
      </Stack>
      {children}
    </Stack>
  );
}
