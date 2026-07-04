import type { ElementType } from 'react';

import type {
  LayoutAlign,
  LayoutJustify,
  LayoutSpacing,
  PolymorphicProps,
} from '../shared';

export interface InlineOwnProps {
  readonly gap?: LayoutSpacing;
  readonly align?: LayoutAlign;
  readonly justify?: LayoutJustify;
  readonly wrap?: boolean;
}

export type InlineProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  InlineOwnProps
>;
