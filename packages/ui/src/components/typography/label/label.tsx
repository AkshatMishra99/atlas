import type { ReactElement } from 'react';

import type { LabelProps } from './label.types';

export function Label({ tone, children }: LabelProps): ReactElement {
  return <span data-tone={tone}>{children}</span>;
}
