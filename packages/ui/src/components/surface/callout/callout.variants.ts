import { cva } from 'class-variance-authority';

export const calloutVariants = cva(
  'flex gap-3 rounded-md border border-border-subtle border-l-4 bg-surface-primary p-4',
  {
    variants: {
      variant: {
        info: 'border-l-accent-primary',
        success: 'border-l-success',
        warning: 'border-l-warning',
        danger: 'border-l-danger',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  },
);

export const calloutIconVariants = cva('shrink-0 text-text-secondary');

export const calloutBodyVariants = cva('flex min-w-0 flex-1 flex-col gap-1');

export const calloutTitleVariants = cva(
  'font-body text-sm font-semibold text-text-primary',
);

export const calloutDescriptionVariants = cva(
  'font-body text-sm text-text-secondary',
);
