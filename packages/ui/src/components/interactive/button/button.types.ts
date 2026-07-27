import type { ButtonHTMLAttributes, ReactNode } from 'react';

import type { buttonVariantClasses } from '../shared/interactive-base';

export type ButtonVariant = keyof typeof buttonVariantClasses;

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export interface ButtonOwnProps {
  readonly children: ReactNode;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly disabled?: boolean;
  readonly loading?: boolean;
  readonly leftIcon?: ReactNode;
  readonly rightIcon?: ReactNode;
  readonly fullWidth?: boolean;
  readonly type?: 'button' | 'submit' | 'reset';
  readonly asChild?: boolean;
  readonly className?: string;
}

export type ButtonProps = ButtonOwnProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps>;
