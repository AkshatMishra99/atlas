import type { ReactNode } from 'react';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type HeadingVariant =
  | 'hero'
  | '5xl'
  | '4xl'
  | '3xl'
  | '2xl'
  | 'xl'
  | 'lg';

export interface HeadingProps {
  readonly level: HeadingLevel;
  readonly variant: HeadingVariant;
  readonly children: ReactNode;
}
