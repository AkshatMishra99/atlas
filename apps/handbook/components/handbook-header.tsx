import type { ReactElement } from 'react';

import { AtlasBrand, Heading, Text } from '@atlas/ui';
import { Container, Stack } from '@atlas/ui/layout';

const HANDBOOK_TITLE = 'Handbook';
const HANDBOOK_DESCRIPTION =
  'Internal documentation for the Atlas design system, engineering standards, and platform architecture.';

export function HandbookHeader(): ReactElement {
  return (
    <header className="border-b border-border-subtle bg-surface-primary">
      <Container className="md:p-12" padding={8} width="hero">
        <Stack gap={6}>
          <AtlasBrand />

          <Stack gap={4}>
            <Heading level={1} variant="4xl">
              {HANDBOOK_TITLE}
            </Heading>
            <Text variant="lg">{HANDBOOK_DESCRIPTION}</Text>
          </Stack>

          <div
            aria-hidden="true"
            className="min-h-6"
            data-handbook-version-slot
          />
        </Stack>
      </Container>
    </header>
  );
}
