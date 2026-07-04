import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  [
    'relative inline-flex items-center justify-center font-body font-medium',
    'rounded-sm transition-colors duration-fast ease-standard',
    'motion-reduce:transition-none',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary',
    'focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary',
    'disabled:pointer-events-none disabled:opacity-50',
    'aria-disabled:pointer-events-none aria-disabled:opacity-50',
  ].join(' '),
  {
    variants: {
      variant: {
        primary:
          'bg-accent-primary text-text-inverse hover:bg-accent-secondary active:bg-accent-primary',
        secondary:
          'border border-accent-primary bg-transparent text-accent-primary hover:bg-surface-hover active:bg-surface-elevated',
        outline:
          'border border-border-default bg-transparent text-text-primary hover:bg-surface-hover active:bg-surface-elevated',
        ghost:
          'bg-transparent text-text-primary hover:bg-surface-hover active:bg-surface-elevated',
        destructive:
          'bg-danger text-text-inverse hover:bg-surface-hover hover:text-danger active:bg-danger',
      },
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
