import { cva } from 'class-variance-authority';

import { alignClasses, gapClasses, justifyClasses } from '../shared';

export const inlineVariants = cva('flex flex-row', {
  variants: {
    gap: gapClasses,
    align: alignClasses,
    justify: justifyClasses,
    wrap: {
      true: 'flex-wrap',
      false: 'flex-nowrap',
    },
  },
  defaultVariants: {
    gap: 4,
    align: 'center',
    justify: 'start',
    wrap: false,
  },
});
