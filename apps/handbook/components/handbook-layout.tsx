import type { ReactElement, ReactNode } from 'react';

import { HandbookContent } from './handbook-content';
import { HandbookHeader } from './handbook-header';
import { HandbookSidebar } from './handbook-sidebar';

interface HandbookLayoutProps {
  readonly children: ReactNode;
}

export function HandbookLayout({ children }: HandbookLayoutProps): ReactElement {
  return (
    <div className="flex min-h-dvh flex-col bg-background-primary">
      <HandbookHeader />

      <div className="flex flex-1 flex-col lg:flex-row">
        <HandbookSidebar />
        <HandbookContent>{children}</HandbookContent>
      </div>
    </div>
  );
}
