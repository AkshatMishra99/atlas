import { cva } from 'class-variance-authority';

export const codeBlockWrapperVariants = cva(
  'overflow-hidden rounded-md border border-border-subtle bg-surface-primary shadow-sm',
);

export const codeBlockHeaderVariants = cva(
  'flex items-center justify-between border-b border-border-subtle px-4 py-2',
);

export const codeBlockLanguageVariants = cva(
  'font-mono text-xs uppercase tracking-wide text-text-muted',
);

export const codeBlockCopyVariants = cva(
  'rounded-sm px-2 py-1 font-body text-xs text-text-secondary',
);

export const codeBlockContentVariants = cva(
  'overflow-x-auto p-4 font-mono text-sm leading-normal tracking-normal text-text-primary',
);
