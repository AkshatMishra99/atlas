import type { ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type { LabelProps } from './label.types';
import { labelVariants } from './label.variants';

export function Label({ tone, children }: LabelProps): ReactElement {
  return <span className={cn(labelVariants({ tone }))}>{children}</span>;
}
