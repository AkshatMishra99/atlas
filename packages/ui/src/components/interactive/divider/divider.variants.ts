import { cva } from 'class-variance-authority';

export const dividerLineVariants = cva('shrink-0 border-border-default', {
  variants: {
    orientation: {
      horizontal: 'w-full border-t',
      vertical: 'h-full min-h-4 border-l',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
});

export const dividerLabelVariants = cva(
  'shrink-0 font-body text-sm text-text-muted',
);

export const dividerContainerVariants = cva('flex items-center', {
  variants: {
    orientation: {
      horizontal: 'w-full gap-4',
      vertical: 'h-full flex-col gap-4',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
});
