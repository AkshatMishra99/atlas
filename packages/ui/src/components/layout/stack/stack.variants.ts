import { cva } from 'class-variance-authority';

import { alignClasses, gapClasses, justifyClasses } from '../shared';

export const stackVariants = cva('flex flex-col', {
  variants: {
    gap: gapClasses,
    align: alignClasses,
    justify: justifyClasses,
  },
  defaultVariants: {
    gap: 4,
    align: 'stretch',
    justify: 'start',
  },
});
