import type { ReactElement, ReactNode } from 'react';

import { cn } from '../../../lib/cn';
import type { ChipProps } from './chip.types';
import { chipVariants } from './chip.variants';

interface ChipContentProps {
  readonly children: ReactNode;
  readonly leftIcon?: ReactNode;
  readonly rightIcon?: ReactNode;
}

function ChipContent({
  children,
  leftIcon,
  rightIcon,
}: ChipContentProps): ReactElement {
  return (
    <>
      {leftIcon ? (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {leftIcon}
        </span>
      ) : null}
      <span>{children}</span>
      {rightIcon ? (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {rightIcon}
        </span>
      ) : null}
    </>
  );
}

export function Chip({
  children,
  variant,
  selected = false,
  disabled = false,
  leftIcon,
  rightIcon,
  type = 'button',
  className,
  ...rest
}: ChipProps): ReactElement {
  return (
    <button
      {...rest}
      aria-pressed={selected}
      className={cn(chipVariants({ variant, selected }), className)}
      disabled={disabled}
      type={type}
    >
      <ChipContent leftIcon={leftIcon} rightIcon={rightIcon}>
        {children}
      </ChipContent>
    </button>
  );
}
