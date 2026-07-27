import type { ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type { BadgeProps } from './badge.types';
import { badgeVariants } from './badge.variants';

export function Badge({
  children,
  variant,
  size,
  className,
  ...rest
}: BadgeProps): ReactElement {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...rest}>
      {children}
    </span>
  );
}
