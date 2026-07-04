import { createElement, type ElementType, type ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type { ClusterProps } from './cluster.types';
import { clusterVariants } from './cluster.variants';

export function Cluster<C extends ElementType = 'div'>({
  as,
  gap,
  align,
  justify,
  className,
  children,
  ...rest
}: ClusterProps<C>): ReactElement {
  const Component = as ?? 'div';

  return createElement(
    Component,
    {
      className: cn(clusterVariants({ gap, align, justify }), className),
      ...rest,
    },
    children,
  );
}
