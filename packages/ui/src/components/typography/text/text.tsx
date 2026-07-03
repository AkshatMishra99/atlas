import type { ReactElement } from 'react';

import type { TextProps } from './text.types';

export function Text({ variant, children }: TextProps): ReactElement {
  return <p data-variant={variant}>{children}</p>;
}
