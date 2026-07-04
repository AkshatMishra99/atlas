import { cva } from 'class-variance-authority';

export const brandTitleVariants = cva(
  'font-heading text-xl font-semibold uppercase tracking-[0.2em] text-text-primary',
);

export const brandTaglineVariants = cva(
  'font-body text-sm text-text-secondary',
);
