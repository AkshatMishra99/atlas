import { createElement, type ElementType, type ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type { InlineProps } from './inline.types';
import { inlineVariants } from './inline.variants';

export function Inline<C extends ElementType = 'div'>({
  as,
  gap,
  align,
  justify,
  wrap,
  className,
  children,
  ...rest
}: InlineProps<C>): ReactElement {
  const Component = as ?? 'div';

  return createElement(
    Component,
    {
      className: cn(inlineVariants({ gap, align, justify, wrap }), className),
      ...rest,
    },
    children,
  );
}
