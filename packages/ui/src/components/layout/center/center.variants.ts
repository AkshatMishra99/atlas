import { cva } from 'class-variance-authority';

export const centerVariants = cva('flex', {
  variants: {
    axis: {
      horizontal: 'justify-center',
      vertical: 'flex-col items-center',
      both: 'items-center justify-center',
    },
  },
  defaultVariants: {
    axis: 'both',
  },
});
