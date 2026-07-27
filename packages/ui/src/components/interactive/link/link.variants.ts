import { cva } from 'class-variance-authority';

import {
  interactiveFocusClasses,
  interactiveTransitionClasses,
} from '../shared/interactive-base';

export const linkVariants = cva(
  [
    'inline-flex items-center gap-1 font-body font-medium underline-offset-4',
    'hover:underline',
    interactiveTransitionClasses,
    interactiveFocusClasses,
    'rounded-sm',
  ].join(' '),
  {
    variants: {
      variant: {
        default: 'text-text-primary',
        muted: 'text-text-muted',
        primary: 'text-accent-primary',
        inherit: 'text-inherit',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);
