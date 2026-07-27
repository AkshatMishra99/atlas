import { cva } from 'class-variance-authority';

export const panelVariants = cva('flex flex-col');

export const panelHeaderVariants = cva('flex flex-col gap-1 border-b border-border-subtle p-6');

export const panelTitleVariants = cva(
  'font-heading text-base font-semibold text-text-primary md:text-lg lg:text-xl',
);

export const panelDescriptionVariants = cva('text-sm text-text-secondary');

export const panelContentVariants = cva('flex flex-col gap-4 p-6');

export const panelFooterVariants = cva(
  'flex items-center gap-4 border-t border-border-subtle p-6',
);
