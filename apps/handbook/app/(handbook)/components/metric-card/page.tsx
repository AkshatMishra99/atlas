import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { Code, Heading, Label, MetricCard, Text } from '@atlas/ui';
import { Grid, Stack } from '@atlas/ui/layout';

import { ThemeToggle } from '../../typography/theme-toggle';
import { ShowcaseSection } from '../button/sections/showcase-section';

export const metadata: Metadata = {
  title: 'MetricCard | Atlas Handbook',
  description: 'Atlas MetricCard reference for portfolio statistics.',
};

const metrics = [
  { label: 'Years Experience', value: '5+' },
  { label: 'Projects Delivered', value: '50+' },
  { label: 'Users', value: '100K+' },
] as const;

const usageSample = `import { MetricCard } from '@atlas/ui';

<MetricCard label="Projects Delivered" value="50+" />

<MetricCard
  label="Users"
  value="100K+"
  description="Across all platforms"
/>`;

export default function MetricCardPage(): ReactElement {
  return (
    <>
      <Stack as="header" gap={6}>
        <Heading level={1} variant="hero">
          MetricCard
        </Heading>
        <Text variant="lg">
          Portfolio statistics display for key metrics with optional icon,
          trend, and description.
        </Text>
        <ThemeToggle />
      </Stack>

      <ShowcaseSection
        ariaLabel="Examples"
        description="Basic metrics and extended composition."
        title="Examples"
      >
        <Stack gap={6}>
          <Grid columns={3} gap={4}>
            {metrics.map((metric) => (
              <MetricCard
                key={metric.label}
                label={metric.label}
                value={metric.value}
              />
            ))}
          </Grid>
          <Stack gap={2}>
            <Label tone="muted">with description and trend</Label>
            <MetricCard
              description="Year over year growth"
              label="Active Users"
              trend={<span>+12%</span>}
              value="24K"
            />
          </Stack>
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Accessibility"
        description="Metric label and value relationship."
        title="Accessibility"
      >
        <Stack as="ul" className="list-disc pl-6" gap={2}>
          <li>
            <Text variant="base">
              Root uses role=&quot;group&quot; with an aria-label combining
              value and label.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Do not rely on visual hierarchy alone; label text is always
              rendered.
            </Text>
          </li>
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="API"
        description="Import from @atlas/ui."
        title="API"
      >
        <Stack gap={4}>
          <Code>{usageSample}</Code>
          <Text variant="sm">
            label: string — value: string — icon: ReactNode — trend: ReactNode
            — description: string — className: string
          </Text>
        </Stack>
      </ShowcaseSection>
    </>
  );
}
