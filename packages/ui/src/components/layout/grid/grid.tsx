import { createElement, type ElementType, type ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type { GridProps } from './grid.types';
import { gridVariants } from './grid.variants';

export function Grid<C extends ElementType = 'div'>({
  as,
  columns,
  gap,
  className,
  children,
  ...rest
}: GridProps<C>): ReactElement {
  const Component = as ?? 'div';

  return createElement(
    Component,
    {
      className: cn(gridVariants({ columns, gap }), className),
      ...rest,
    },
    children,
  );
}
