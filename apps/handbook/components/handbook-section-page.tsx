import type { ReactElement } from 'react';

import { Heading, Label, Text } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import type { HandbookNavEntry } from '../lib/handbook-content/types';

interface HandbookSectionPageProps {
  readonly section: HandbookNavEntry;
}

export function HandbookSectionPage({
  section,
}: HandbookSectionPageProps): ReactElement {
  return (
    <Stack as="header" gap={6}>
      <Heading level={1} variant="hero">
        {section.title}
      </Heading>
      {section.description ? (
        <Text variant="lg">{section.description}</Text>
      ) : null}
      <Label tone="muted">Documentation in progress</Label>
    </Stack>
  );
}
