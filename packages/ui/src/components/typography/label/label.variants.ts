import { cva } from 'class-variance-authority';

export const labelVariants = cva(
  'inline-block font-body text-xs font-medium uppercase tracking-wider',
  {
    variants: {
      tone: {
        default: 'text-text-primary',
        muted: 'text-text-muted',
        accent: 'text-accent-primary',
        danger: 'text-danger',
      },
    },
  },
);
