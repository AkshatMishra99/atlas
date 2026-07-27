import type { ButtonHTMLAttributes, ReactElement, ReactNode } from 'react';

import type { ButtonSize, ButtonVariant } from '../button/button.types';

export type IconButtonSize = ButtonSize;

export type IconButtonVariant = ButtonVariant;

export interface IconButtonOwnProps {
  readonly children: ReactNode;
  readonly 'aria-label': string;
  readonly variant?: IconButtonVariant;
  readonly size?: IconButtonSize;
  readonly disabled?: boolean;
  readonly loading?: boolean;
  readonly type?: 'button' | 'submit' | 'reset';
  readonly asChild?: boolean;
  readonly className?: string;
}

export type IconButtonProps = IconButtonOwnProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof IconButtonOwnProps | 'aria-label'
  > & {
    readonly 'aria-label': string;
  };

export type IconButtonElement = ReactElement;
