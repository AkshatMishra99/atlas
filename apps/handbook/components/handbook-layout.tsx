import type { ReactElement, ReactNode } from 'react';

import { Inline, Stack } from '@atlas/ui/layout';

import { HandbookContent } from './handbook-content';
import { HandbookHeader } from './handbook-header';
import { HandbookSidebar } from './handbook-sidebar';

interface HandbookLayoutProps {
  readonly children: ReactNode;
}

export function HandbookLayout({ children }: HandbookLayoutProps): ReactElement {
  return (
    <Stack className="min-h-dvh bg-background-primary">
      <HandbookHeader />

      <Inline align="stretch" className="flex-1 flex-col lg:flex-row">
        <HandbookSidebar />
        <HandbookContent>{children}</HandbookContent>
      </Inline>
    </Stack>
  );
}
