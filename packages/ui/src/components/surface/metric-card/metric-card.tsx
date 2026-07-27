import type { ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import { Card } from '../card';
import type { MetricCardProps } from './metric-card.types';
import {
  metricCardDescriptionVariants,
  metricCardHeaderVariants,
  metricCardIconVariants,
  metricCardLabelVariants,
  metricCardTrendVariants,
  metricCardValueVariants,
  metricCardVariants,
} from './metric-card.variants';

export function MetricCard({
  label,
  value,
  icon,
  trend,
  description,
  className,
  ...rest
}: MetricCardProps): ReactElement {
  return (
    <Card
      aria-label={`${value} ${label}`}
      className={cn(metricCardVariants(), className)}
      role="group"
      {...rest}
    >
      <div className={metricCardHeaderVariants()}>
        <p className={metricCardValueVariants()}>{value}</p>
        {icon ? (
          <span aria-hidden="true" className={metricCardIconVariants()}>
            {icon}
          </span>
        ) : null}
      </div>
      <p className={metricCardLabelVariants()}>{label}</p>
      {description ? (
        <p className={metricCardDescriptionVariants()}>{description}</p>
      ) : null}
      {trend ? (
        <div className={metricCardTrendVariants()}>{trend}</div>
      ) : null}
    </Card>
  );
}
