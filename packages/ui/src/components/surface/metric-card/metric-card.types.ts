import type { HTMLAttributes, ReactNode } from 'react';

export interface MetricCardOwnProps {
  readonly label: string;
  readonly value: string;
  readonly icon?: ReactNode;
  readonly trend?: ReactNode;
  readonly description?: string;
  readonly className?: string;
}

export type MetricCardProps = MetricCardOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof MetricCardOwnProps>;
