import type { ElementType } from 'react';

import type {
  LayoutAlign,
  LayoutJustify,
  LayoutSpacing,
  PolymorphicProps,
} from '../shared';

export interface ClusterOwnProps {
  readonly gap?: LayoutSpacing;
  readonly align?: LayoutAlign;
  readonly justify?: LayoutJustify;
}

export type ClusterProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  ClusterOwnProps
>;
