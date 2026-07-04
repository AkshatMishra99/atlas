import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

export type PolymorphicProps<
  T extends ElementType,
  OwnProps extends object,
> = OwnProps & {
  readonly as?: T;
  readonly className?: string;
  readonly children?: ReactNode;
} & Omit<
  ComponentPropsWithoutRef<T>,
  keyof OwnProps | 'as' | 'className' | 'children'
>;
