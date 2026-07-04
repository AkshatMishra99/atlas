import { createElement, type ElementType, type ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type { SpacerProps } from './spacer.types';
import { spacerClassName } from './spacer.variants';

export function Spacer<C extends ElementType = 'div'>({
  as,
  size,
  axis = 'vertical',
  className,
  ...rest
}: SpacerProps<C>): ReactElement {
  const Component = as ?? 'div';

  return createElement(Component, {
    'aria-hidden': true,
    className: cn(spacerClassName(axis, size), className),
    ...rest,
  });
}
