import type { ElementType } from 'react';

import type { PolymorphicProps } from '../shared';

export type CenterAxis = 'horizontal' | 'vertical' | 'both';

export interface CenterOwnProps {
  readonly axis?: CenterAxis;
}

export type CenterProps<T extends ElementType = 'div'> = PolymorphicProps<
  T,
  CenterOwnProps
>;
