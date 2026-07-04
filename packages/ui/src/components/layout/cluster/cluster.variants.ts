import { cva } from 'class-variance-authority';

import { alignClasses, gapClasses, justifyClasses } from '../shared';

export const clusterVariants = cva('flex flex-wrap', {
  variants: {
    gap: gapClasses,
    align: alignClasses,
    justify: justifyClasses,
  },
  defaultVariants: {
    gap: 4,
    align: 'center',
    justify: 'start',
  },
});
