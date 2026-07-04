import {
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from 'react';

import { cn } from '../../../lib/cn';
import { Slot } from '../../primitives/slot';
import { ButtonSpinner } from './button.spinner';
import type { ButtonProps, ButtonSize } from './button.types';
import { buttonVariants } from './button.variants';

interface ButtonContentProps {
  readonly children: ReactNode;
  readonly leftIcon?: ReactNode;
  readonly loading: boolean;
  readonly loadingClassName: string | undefined;
  readonly rightIcon?: ReactNode;
  readonly size: ButtonSize;
}

function ButtonContent({
  children,
  leftIcon,
  loading,
  loadingClassName,
  rightIcon,
  size,
}: ButtonContentProps): ReactElement {
  return (
    <>
      {loading ? (
        <span
          aria-hidden="true"
          className="absolute inset-0 inline-flex items-center justify-center"
        >
          <ButtonSpinner size={size} />
        </span>
      ) : null}
      {leftIcon ? (
        <span aria-hidden="true" className={loadingClassName}>
          {leftIcon}
        </span>
      ) : null}
      <span className={loadingClassName}>{children}</span>
      {rightIcon ? (
        <span aria-hidden="true" className={loadingClassName}>
          {rightIcon}
        </span>
      ) : null}
    </>
  );
}

export function Button({
  children,
  variant,
  size,
  disabled = false,
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth,
  type = 'button',
  asChild = false,
  className,
  ...rest
}: ButtonProps): ReactElement {
  const isDisabled = disabled || loading;
  const resolvedSize = size ?? 'md';
  const loadingClassName = loading ? 'invisible' : undefined;

  const sharedProps = {
    'aria-busy': loading ? true : undefined,
    'aria-disabled': isDisabled ? true : undefined,
    className: cn(buttonVariants({ variant, size, fullWidth }), className),
    ...rest,
  };

  const contentProps = {
    leftIcon,
    loading,
    loadingClassName,
    rightIcon,
    size: resolvedSize,
  };

  if (asChild) {
    if (!isValidElement(children)) {
      throw new Error(
        'Button with asChild expects a single valid React element child.',
      );
    }

    const child = children as ReactElement<{ readonly children?: ReactNode }>;

    return (
      <Slot {...sharedProps}>
        {cloneElement(child, {}, (
          <ButtonContent {...contentProps}>
            {child.props.children}
          </ButtonContent>
        ))}
      </Slot>
    );
  }

  return (
    <button {...sharedProps} disabled={isDisabled} type={type}>
      <ButtonContent {...contentProps}>{children}</ButtonContent>
    </button>
  );
}
