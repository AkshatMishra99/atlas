import type { ElementType } from 'react';

import type { LayoutSpacing } from '../shared';
import type { PolymorphicProps } from '../shared';

export type ContainerWidth =
  | 'hero'
  | 'content'
  | 'documentation'
  | 'reading'
  | 'wide'
  | 'full';

export interface ContainerOwnProps {
  readonly width?: ContainerWidth;
  readonly padding?: LayoutSpacing;
}

export type ContainerProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  ContainerOwnProps
>;
