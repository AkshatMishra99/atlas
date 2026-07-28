import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { MetricCard } from '@atlas/ui';
import { Grid, Stack } from '@atlas/ui/layout';

import { dashboardSummaryMetrics } from '../../../lib/dashboard-content';

export const metadata: Metadata = {
  title: 'Dashboard — Atlas Admin',
  description: 'Atlas administration platform overview.',
};

export default function DashboardPage(): ReactElement {
  return (
    <section aria-labelledby="dashboard-heading">
      <Stack gap={8}>
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-text-secondary">
            Overview
          </p>
          <h1
            className="mt-2 text-3xl font-semibold tracking-tight text-text-primary"
            id="dashboard-heading"
          >
            Dashboard
          </h1>
          <p className="mt-2 max-w-2xl text-base text-text-secondary">
            Platform summary metrics. Values are placeholders until content
            modules are connected.
          </p>
        </div>

        <Grid
          aria-label="Platform summary metrics"
          className="grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
          columns={3}
          gap={4}
        >
          {dashboardSummaryMetrics.map((metric) => (
            <MetricCard
              key={metric.id}
              description={metric.description}
              label={metric.label}
              value={metric.value}
            />
          ))}
        </Grid>
      </Stack>
    </section>
  );
}
