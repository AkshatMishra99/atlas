import { cva } from 'class-variance-authority';

export const badgeVariants = cva(
  'inline-flex items-center font-body font-medium rounded-sm',
  {
    variants: {
      variant: {
        neutral:
          'border border-border-subtle bg-surface-secondary text-text-secondary',
        primary: 'bg-accent-subtle text-accent-primary',
        success: 'bg-success/12 text-success',
        warning: 'bg-warning/14 text-warning',
        danger: 'bg-danger/12 text-danger',
      },
      size: {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-1 text-sm',
      },
    },
    defaultVariants: {
      variant: 'neutral',
      size: 'md',
    },
  },
);
