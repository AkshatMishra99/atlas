import { createElement, type ElementType, type ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type { CenterProps } from './center.types';
import { centerVariants } from './center.variants';

export function Center<C extends ElementType = 'div'>({
  as,
  axis,
  className,
  children,
  ...rest
}: CenterProps<C>): ReactElement {
  const Component = as ?? 'div';

  return createElement(
    Component,
    {
      className: cn(centerVariants({ axis }), className),
      ...rest,
    },
    children,
  );
}
