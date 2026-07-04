import type { ReactElement, ReactNode } from 'react';

interface HandbookContentProps {
  readonly children: ReactNode;
}

export function HandbookContent({ children }: HandbookContentProps): ReactElement {
  return (
    <main
      id="handbook-content"
      className="flex-1 bg-background-primary"
    >
      <div className="mx-auto max-w-[45rem] p-8 md:p-12">
        <div className="flex flex-col gap-16 font-body text-text-primary">
          {children}
        </div>
      </div>
    </main>
  );
}
