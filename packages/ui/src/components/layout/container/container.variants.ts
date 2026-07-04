import { cva } from 'class-variance-authority';

import { paddingClasses } from '../shared';

export const containerVariants = cva('w-full', {
  variants: {
    width: {
      hero: 'mx-auto max-w-[75rem]',
      content: 'mx-auto max-w-[47.5rem]',
      documentation: 'mx-auto max-w-[45rem]',
      reading: 'mx-auto max-w-[42.5rem]',
      wide: 'mx-auto max-w-[60rem]',
      full: 'max-w-full',
    },
    padding: paddingClasses,
  },
  defaultVariants: {
    width: 'content',
  },
});
