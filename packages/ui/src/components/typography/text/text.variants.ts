import { cva } from 'class-variance-authority';

export const textVariants = cva(
  'max-w-prose font-body leading-relaxed text-text-primary',
  {
    variants: {
      variant: {
        xs: 'text-xs text-text-muted',
        sm: 'text-sm text-text-secondary',
        base: 'text-base',
        lg: 'text-lg',
        xl: 'text-xl font-medium',
      },
    },
  },
);
