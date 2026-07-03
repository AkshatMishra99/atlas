import type { ReactNode } from 'react';

export type TextVariant = 'xs' | 'sm' | 'base' | 'lg' | 'xl';

export interface TextProps {
  readonly variant: TextVariant;
  readonly children: ReactNode;
}
