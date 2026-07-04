import { cva } from 'class-variance-authority';

export const headingVariants = cva(
  'font-heading font-semibold text-text-primary leading-tight tracking-tight',
  {
    variants: {
      variant: {
        hero: 'text-4xl font-bold md:text-5xl lg:text-hero',
        '5xl': 'text-3xl font-bold md:text-4xl lg:text-5xl',
        '4xl': 'text-2xl font-bold md:text-3xl lg:text-4xl',
        '3xl': 'text-xl font-semibold md:text-2xl lg:text-3xl',
        '2xl': 'text-lg font-semibold md:text-xl lg:text-2xl',
        xl: 'text-base font-semibold md:text-lg lg:text-xl',
        lg: 'text-sm font-semibold md:text-base lg:text-lg',
      },
    },
  },
);
