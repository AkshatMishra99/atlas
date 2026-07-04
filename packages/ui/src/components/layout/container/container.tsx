import { createElement, type ElementType, type ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type { ContainerProps } from './container.types';
import { containerVariants } from './container.variants';

export function Container<C extends ElementType = 'div'>({
  as,
  width,
  padding,
  className,
  children,
  ...rest
}: ContainerProps<C>): ReactElement {
  const Component = as ?? 'div';

  return createElement(
    Component,
    {
      className: cn(containerVariants({ width, padding }), className),
      ...rest,
    },
    children,
  );
}
