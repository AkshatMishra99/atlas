import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ChipVariant = 'filled' | 'outlined';

export interface ChipOwnProps {
  readonly children: ReactNode;
  readonly variant?: ChipVariant;
  readonly selected?: boolean;
  readonly disabled?: boolean;
  readonly leftIcon?: ReactNode;
  readonly rightIcon?: ReactNode;
  readonly type?: 'button' | 'submit' | 'reset';
  readonly className?: string;
}

export type ChipProps = ChipOwnProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ChipOwnProps>;
