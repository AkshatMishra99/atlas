import { cva } from 'class-variance-authority';

export const badgeVariants = cva(
  'inline-flex items-center font-body font-medium rounded-sm',
  {
    variants: {
      variant: {
        neutral: 'bg-surface-elevated text-text-secondary',
        primary: 'bg-accent-primary text-text-inverse',
        success: 'bg-success text-text-inverse',
        warning: 'bg-warning text-text-inverse',
        danger: 'bg-danger text-text-inverse',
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
