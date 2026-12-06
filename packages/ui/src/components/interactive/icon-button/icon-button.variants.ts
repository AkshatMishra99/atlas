import { cva } from 'class-variance-authority';

import {
  buttonVariantClasses,
  interactiveDisabledClasses,
  interactiveFocusClasses,
  interactiveTransitionClasses,
} from '../shared/interactive-base';

export const iconButtonVariants = cva(
  [
    'relative inline-flex shrink-0 items-center justify-center font-body font-medium',
    'rounded-md',
    interactiveTransitionClasses,
    interactiveFocusClasses,
    interactiveDisabledClasses,
  ].join(' '),
  {
    variants: {
      variant: buttonVariantClasses,
      size: {
        xs: 'size-6 p-1',
        sm: 'size-8 p-2',
        md: 'size-9 p-2',
        lg: 'size-11 p-3',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);
