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
    'bg-accent-solid text-accent-contrast shadow-sm hover:bg-accent-solid-hover active:bg-accent-solid',
  secondary:
    'border border-border-default bg-surface-primary text-text-primary shadow-sm hover:border-border-strong hover:bg-surface-hover active:bg-surface-secondary',
  outline:
    'border border-border-default bg-transparent text-text-primary hover:bg-surface-hover active:bg-surface-secondary',
  ghost:
    'bg-transparent text-text-secondary hover:bg-surface-hover hover:text-text-primary active:bg-surface-secondary',
  destructive:
    'bg-danger text-text-inverse shadow-sm hover:bg-danger/90 active:bg-danger',
} as const;
