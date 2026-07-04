import type { ElementType } from 'react';

import type { LayoutSpacing, PolymorphicProps } from '../shared';

export type SpacerAxis = 'horizontal' | 'vertical';

export interface SpacerOwnProps {
  readonly size: LayoutSpacing;
  readonly axis?: SpacerAxis;
}

export type SpacerProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  SpacerOwnProps
>;
