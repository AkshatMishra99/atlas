import { cva } from 'class-variance-authority';

export const cardVariants = cva(
  'rounded-lg border border-border-subtle bg-surface-primary shadow-sm',
  {
    variants: {
      elevated: {
        true: 'bg-surface-elevated shadow-md',
        false: '',
      },
    },
    defaultVariants: {
      elevated: false,
    },
  },
);
