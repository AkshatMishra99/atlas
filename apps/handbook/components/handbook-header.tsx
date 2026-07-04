import type { ReactElement } from 'react';

import { AtlasBrand, Heading, Text } from '@atlas/ui';

const HANDBOOK_TITLE = 'Handbook';
const HANDBOOK_DESCRIPTION =
  'Internal documentation for the Atlas design system, engineering standards, and platform architecture.';

export function HandbookHeader(): ReactElement {
  return (
    <header className="border-b border-border-subtle bg-surface-primary">
      <div className="mx-auto flex max-w-[75rem] flex-col gap-6 p-8 md:p-12">
        <AtlasBrand />

        <div className="flex flex-col gap-4">
          <Heading level={1} variant="4xl">
            {HANDBOOK_TITLE}
          </Heading>
          <Text variant="lg">{HANDBOOK_DESCRIPTION}</Text>
        </div>

        <div
          aria-hidden="true"
          className="min-h-6"
          data-handbook-version-slot
        />
      </div>
    </header>
  );
}
