import type { ElementType } from 'react';

import type {
  LayoutAlign,
  LayoutJustify,
  LayoutSpacing,
  PolymorphicProps,
} from '../shared';

export interface StackOwnProps {
  readonly gap?: LayoutSpacing;
  readonly align?: LayoutAlign;
  readonly justify?: LayoutJustify;
}

export type StackProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  StackOwnProps
>;
