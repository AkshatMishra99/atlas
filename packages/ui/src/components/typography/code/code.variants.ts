import { cva } from 'class-variance-authority';

export const codeBlockVariants = cva(
  'overflow-x-auto rounded-md border border-border-subtle bg-surface-primary p-4 shadow-sm',
);

export const codeVariants = cva('font-mono text-sm leading-normal tracking-normal text-text-primary', {
  variants: {
    inline: {
      true: 'inline rounded-sm bg-surface-elevated px-1 py-0.5',
      false: 'block whitespace-pre-wrap',
    },
  },
  defaultVariants: {
    inline: false,
  },
});
