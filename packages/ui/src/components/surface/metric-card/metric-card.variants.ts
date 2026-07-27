import { cva } from 'class-variance-authority';

export const metricCardVariants = cva('flex flex-col gap-2 p-6');

export const metricCardHeaderVariants = cva('flex items-start justify-between gap-4');

export const metricCardValueVariants = cva(
  'font-heading text-3xl font-bold text-text-primary md:text-4xl',
);

export const metricCardLabelVariants = cva(
  'font-body text-sm font-medium text-text-secondary',
);

export const metricCardDescriptionVariants = cva(
  'font-body text-xs text-text-muted',
);

export const metricCardTrendVariants = cva(
  'font-body text-xs font-medium text-text-secondary',
);

export const metricCardIconVariants = cva('shrink-0 text-text-muted');
