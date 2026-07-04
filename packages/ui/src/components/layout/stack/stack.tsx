import { createElement, type ElementType, type ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type { StackProps } from './stack.types';
import { stackVariants } from './stack.variants';

export function Stack<C extends ElementType = 'div'>({
  as,
  gap,
  align,
  justify,
  className,
  children,
  ...rest
}: StackProps<C>): ReactElement {
  const Component = as ?? 'div';

  return createElement(
    Component,
    {
      className: cn(stackVariants({ gap, align, justify }), className),
      ...rest,
    },
    children,
  );
}
