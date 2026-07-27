import { isValidElement, type ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import { Slot } from '../../primitives/slot';
import type { CardProps } from './card.types';
import { cardVariants } from './card.variants';

export function Card({
  children,
  elevated = false,
  asChild = false,
  className,
  ...rest
}: CardProps): ReactElement {
  const sharedProps = {
    className: cn(cardVariants({ elevated }), className),
    ...rest,
  };

  if (asChild) {
    if (!isValidElement(children)) {
      throw new Error(
        'Card with asChild expects a single valid React element child.',
      );
    }

    return <Slot {...sharedProps}>{children}</Slot>;
  }

  return <div {...sharedProps}>{children}</div>;
}
