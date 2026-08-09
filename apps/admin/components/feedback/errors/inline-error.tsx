import type { ReactElement } from 'react';

export interface InlineErrorProps {
  readonly message: string;
  readonly id?: string;
}

export function InlineError({ message, id }: InlineErrorProps): ReactElement {
  return (
    <p className="text-xs text-danger" id={id} role="alert">
      {message}
    </p>
  );
}
