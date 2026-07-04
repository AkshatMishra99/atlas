import { cva } from 'class-variance-authority';

import { gapClasses } from '../shared';

export const gridVariants = cva('grid', {
  variants: {
    columns: {
      1: 'grid-cols-1',
      2: 'grid-cols-1 sm:grid-cols-2',
      3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
      6: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6',
      8: 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-8',
      12: 'grid-cols-4 sm:grid-cols-8 lg:grid-cols-12',
    },
    gap: gapClasses,
  },
  defaultVariants: {
    columns: 1,
    gap: 4,
  },
});
