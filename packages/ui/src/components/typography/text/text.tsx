import type { ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type { TextProps } from './text.types';
import { textVariants } from './text.variants';

export function Text({ variant, children }: TextProps): ReactElement {
  return <p className={cn(textVariants({ variant }))}>{children}</p>;
}
