import type { ElementType } from 'react';

import type { PolymorphicProps } from '../shared';

export type SectionSpace = 'component' | 'block' | 'section' | 'page';

export interface SectionOwnProps {
  readonly space?: SectionSpace;
}

export type SectionProps<T extends ElementType = 'section'> = PolymorphicProps<
  T,
  SectionOwnProps
>;
