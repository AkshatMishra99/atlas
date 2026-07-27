export const interactiveFocusClasses = [
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary',
  'focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary',
].join(' ');

export const interactiveDisabledClasses = [
  'disabled:pointer-events-none disabled:opacity-50',
  'aria-disabled:pointer-events-none aria-disabled:opacity-50',
].join(' ');

export const interactiveTransitionClasses = [
  'transition-colors duration-fast ease-standard',
  'motion-reduce:transition-none',
].join(' ');

export const buttonVariantClasses = {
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
} as const;
