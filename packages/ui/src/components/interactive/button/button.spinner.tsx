import type { ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type { ButtonSize } from './button.types';

const spinnerSizeClasses = {
  xs: 'size-3',
  sm: 'size-3',
  md: 'size-4',
  lg: 'size-4',
} as const satisfies Record<ButtonSize, string>;

export interface ButtonSpinnerProps {
  readonly size: ButtonSize;
}

export function ButtonSpinner({ size }: ButtonSpinnerProps): ReactElement {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        'animate-spin motion-reduce:animate-none',
        spinnerSizeClasses[size],
      )}
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        fill="currentColor"
      />
    </svg>
  );
}
