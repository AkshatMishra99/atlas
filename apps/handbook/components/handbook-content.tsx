import type { ReactElement, ReactNode } from 'react';

import { Container, Stack } from '@atlas/ui/layout';

interface HandbookContentProps {
  readonly children: ReactNode;
}

export function HandbookContent({ children }: HandbookContentProps): ReactElement {
  return (
    <main id="handbook-content" className="flex-1 bg-background-primary">
      <Container
        className="md:p-12"
        padding={8}
        width="documentation"
      >
        <Stack className="font-body text-text-primary" gap={16}>
          {children}
        </Stack>
      </Container>
    </main>
  );
}
