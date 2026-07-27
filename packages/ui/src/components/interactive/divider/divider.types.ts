import type { HTMLAttributes, ReactNode } from 'react';

export type DividerOrientation = 'horizontal' | 'vertical';

export interface DividerOwnProps {
  readonly children?: ReactNode;
  readonly orientation?: DividerOrientation;
  readonly className?: string;
}

export type DividerProps = DividerOwnProps &
  Omit<HTMLAttributes<HTMLElement>, keyof DividerOwnProps>;
