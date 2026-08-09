import type { ReactElement, ReactNode } from 'react';

import { Callout } from '@atlas/ui';

export interface FormErrorProps {
  readonly title?: string;
  readonly message: string;
  readonly children?: ReactNode;
}

export function FormError({
  title = 'Unable to save changes',
  message,
  children,
}: FormErrorProps): ReactElement {
  return (
    <Callout role="alert" variant="danger">
      <Callout.Title>{title}</Callout.Title>
      <Callout.Description>{message}</Callout.Description>
      {children}
    </Callout>
  );
}
