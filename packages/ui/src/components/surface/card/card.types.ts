import type { HTMLAttributes, ReactNode } from 'react';

export interface CardOwnProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly elevated?: boolean;
  readonly asChild?: boolean;
}

export type CardProps = CardOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof CardOwnProps>;
