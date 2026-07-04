import { cva } from 'class-variance-authority';

export const sectionVariants = cva('', {
  variants: {
    space: {
      component: 'py-6',
      block: 'py-8',
      section: 'py-20',
      page: 'py-24',
    },
  },
  defaultVariants: {
    space: 'section',
  },
});
