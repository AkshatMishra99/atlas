import {
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from 'react';

import { cn } from '../../../lib/cn';
import { Slot } from '../../primitives/slot';
import { ButtonSpinner } from '../button/button.spinner';
import type { ButtonSize } from '../button/button.types';
import type { IconButtonProps } from './icon-button.types';
import { iconButtonVariants } from './icon-button.variants';

interface IconButtonContentProps {
  readonly children: ReactNode;
  readonly loading: boolean;
  readonly loadingClassName: string | undefined;
  readonly size: ButtonSize;
}

function IconButtonContent({
  children,
  loading,
  loadingClassName,
  size,
}: IconButtonContentProps): ReactElement {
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
      <span aria-hidden="true" className={loadingClassName}>
        {children}
      </span>
    </>
  );
}

export function IconButton({
  children,
  variant,
  size,
  disabled = false,
  loading = false,
  type = 'button',
  asChild = false,
  className,
  'aria-label': ariaLabel,
  ...rest
}: IconButtonProps): ReactElement {
  const isDisabled = disabled || loading;
  const resolvedSize = size ?? 'md';
  const loadingClassName = loading ? 'invisible' : undefined;

  const sharedProps = {
    'aria-busy': loading ? true : undefined,
    'aria-disabled': isDisabled ? true : undefined,
    'aria-label': ariaLabel,
    className: cn(iconButtonVariants({ variant, size }), className),
    ...rest,
  };

  const contentProps = {
    loading,
    loadingClassName,
    size: resolvedSize,
  };

  if (asChild) {
    if (!isValidElement(children)) {
      throw new Error(
        'IconButton with asChild expects a single valid React element child.',
      );
    }

    const child = children as ReactElement<{ readonly children?: ReactNode }>;

    return (
      <Slot {...sharedProps}>
        {cloneElement(child, {}, (
          <IconButtonContent {...contentProps}>
            {child.props.children}
          </IconButtonContent>
        ))}
      </Slot>
    );
  }

  return (
    <button {...sharedProps} disabled={isDisabled} type={type}>
      <IconButtonContent {...contentProps}>{children}</IconButtonContent>
    </button>
  );
}
