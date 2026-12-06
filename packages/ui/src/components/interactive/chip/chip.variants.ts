import { cva } from 'class-variance-authority';

import {
  interactiveDisabledClasses,
  interactiveFocusClasses,
  interactiveTransitionClasses,
} from '../shared/interactive-base';

export const chipVariants = cva(
  [
    'inline-flex items-center gap-1.5 font-body font-medium rounded-sm',
    interactiveTransitionClasses,
    interactiveFocusClasses,
    interactiveDisabledClasses,
  ].join(' '),
  {
    variants: {
      variant: {
        filled: '',
        outlined: 'border',
      },
      selected: {
        true: '',
        false: '',
      },
      size: {
        md: 'px-3 py-1.5 text-sm',
      },
    },
    compoundVariants: [
      {
        variant: 'filled',
        selected: false,
        className:
          'bg-surface-secondary text-text-primary hover:bg-surface-hover active:bg-surface-secondary',
      },
      {
        variant: 'filled',
        selected: true,
        className: 'bg-accent-solid text-accent-contrast hover:bg-accent-solid-hover',
      },
      {
        variant: 'outlined',
        selected: false,
        className:
          'border-border-default bg-transparent text-text-primary hover:bg-surface-hover active:bg-surface-elevated',
      },
      {
        variant: 'outlined',
        selected: true,
        className:
          'border-accent-primary bg-accent-subtle text-accent-primary hover:bg-surface-hover',
      },
    ],
    defaultVariants: {
      variant: 'filled',
      selected: false,
      size: 'md',
    },
  },
);
