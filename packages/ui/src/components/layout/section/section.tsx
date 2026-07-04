import { createElement, type ElementType, type ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type { SectionProps } from './section.types';
import { sectionVariants } from './section.variants';

export function Section<C extends ElementType = 'section'>({
  as,
  space,
  className,
  children,
  ...rest
}: SectionProps<C>): ReactElement {
  const Component = as ?? 'section';

  return createElement(
    Component,
    {
      className: cn(sectionVariants({ space }), className),
      ...rest,
    },
    children,
  );
}
