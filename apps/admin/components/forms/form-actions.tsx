import type { ReactElement, ReactNode } from 'react';

import { Inline } from '@atlas/ui/layout';

export interface FormActionsProps {
  readonly children: ReactNode;
  readonly align?: 'start' | 'end' | 'between';
}

export function FormActions({
  children,
  align = 'end',
}: FormActionsProps): ReactElement {
  const justify =
    align === 'start' ? 'start' : align === 'between' ? 'between' : 'end';

  return (
    <Inline
      align="center"
      className="border-t border-border-subtle pt-6"
      gap={3}
      justify={justify}
    >
      {children}
    </Inline>
  );
}
