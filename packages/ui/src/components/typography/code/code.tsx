import type { ReactElement } from 'react';

import type { CodeProps } from './code.types';

export function Code({ inline = false, children }: CodeProps): ReactElement {
  if (inline) {
    return <code>{children}</code>;
  }

  return (
    <pre>
      <code>{children}</code>
    </pre>
  );
}
