import { cva } from 'class-variance-authority';

import {
  buttonVariantClasses,
  interactiveDisabledClasses,
  interactiveFocusClasses,
  interactiveTransitionClasses,
} from '../shared/interactive-base';

export const buttonVariants = cva(
  [
    'relative inline-flex items-center justify-center font-body font-medium',
    'rounded-md',
    interactiveTransitionClasses,
    interactiveFocusClasses,
    interactiveDisabledClasses,
  ].join(' '),
  {
    variants: {
      variant: buttonVariantClasses,
      size: {
        xs: 'gap-1 px-2 py-1 text-xs',
        sm: 'gap-1 px-3 py-2 text-sm',
        md: 'gap-2 px-4 py-2 text-sm',
        lg: 'gap-2 px-6 py-3 text-base',
      },
      fullWidth: {
        true: 'w-full',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      fullWidth: false,
    },
  },
);
