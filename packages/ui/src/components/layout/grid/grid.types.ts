import type { ElementType } from 'react';

import type { LayoutSpacing, PolymorphicProps } from '../shared';

export type GridColumns = 1 | 2 | 3 | 4 | 6 | 8 | 12;

export interface GridOwnProps {
  readonly columns?: GridColumns;
  readonly gap?: LayoutSpacing;
}

export type GridProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  GridOwnProps
>;
