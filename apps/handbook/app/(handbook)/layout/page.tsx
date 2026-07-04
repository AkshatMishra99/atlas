import type { Metadata } from 'next';
import type { ReactElement, ReactNode } from 'react';

import { Code, Heading, Label, Text } from '@atlas/ui';
import {
  Center,
  Cluster,
  Container,
  Grid,
  Inline,
  Section,
  Spacer,
  Stack,
  type ContainerWidth,
  type GridColumns,
  type LayoutSpacing,
  type SectionSpace,
} from '@atlas/ui/layout';

import { ThemeToggle } from '../typography/theme-toggle';
import {
  DemoBlock,
  DemoCell,
  DemoSurface,
  layoutBestPractices,
  layoutUseCases,
} from './showcase';

export const metadata: Metadata = {
  title: 'Layout | Atlas Handbook',
  description:
    'Atlas design system layout primitives reference for documentation, visual regression, and developer guidance.',
};

const containerWidths = [
  'content',
  'documentation',
  'wide',
  'hero',
] as const satisfies readonly ContainerWidth[];

const stackGaps = [2, 4, 8] as const satisfies readonly LayoutSpacing[];

const stackAlignments = ['start', 'center', 'stretch'] as const;

const gridColumns = [1, 2, 3, 4, 6, 12] as const satisfies readonly GridColumns[];

const sectionSpaces = [
  'component',
  'block',
  'section',
  'page',
] as const satisfies readonly SectionSpace[];

const spacerSizes = [2, 4, 8, 12] as const satisfies readonly LayoutSpacing[];

const clusterItems = [
  'Design System',
  'TypeScript',
  'Accessibility',
  'Layout',
  'Tokens',
  'Handbook',
] as const;

interface ShowcaseSectionProps {
  readonly ariaLabel: string;
  readonly bestPractices: string;
  readonly children: ReactNode;
  readonly code?: string;
  readonly description: string;
  readonly title: string;
  readonly useCases: readonly string[];
}

function ShowcaseSection({
  ariaLabel,
  bestPractices,
  children,
  code,
  description,
  title,
  useCases,
}: ShowcaseSectionProps): ReactElement {
  return (
    <Stack aria-label={ariaLabel} as="section" gap={8}>
      <Stack gap={4}>
        <Heading level={2} variant="3xl">
          {title}
        </Heading>
        <Text variant="lg">{description}</Text>
      </Stack>

      <Stack gap={6}>{children}</Stack>

      {code ? (
        <Stack gap={3}>
          <Label tone="muted">example</Label>
          <Code>{code}</Code>
        </Stack>
      ) : null}

      <Stack gap={4}>
        <Stack gap={2}>
          <Heading level={3} variant="lg">
            Best practices
          </Heading>
          <Text variant="base">{bestPractices}</Text>
        </Stack>

        <Stack gap={2}>
          <Heading level={3} variant="lg">
            Common use cases
          </Heading>
          <Stack as="ul" className="list-disc pl-6" gap={2}>
            {useCases.map((useCase) => (
              <li key={useCase}>
                <Text variant="base">{useCase}</Text>
              </li>
            ))}
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}

export default function LayoutPage(): ReactElement {
  return (
    <>
      <Stack as="header" gap={6}>
        <Heading level={1} variant="hero">
          Layout
        </Heading>
        <Text variant="lg">
          Reference page for Atlas layout primitives. Use this page to validate
          structure, spacing, responsiveness, and theme behavior before broader
          design system rollout.
        </Text>
        <ThemeToggle />
      </Stack>

      <ShowcaseSection
        ariaLabel="Container"
        bestPractices={layoutBestPractices.container}
        code={`import { Container, Stack } from '@atlas/ui/layout';

<Container width="documentation" padding={8}>
  <Stack gap={6}>{children}</Stack>
</Container>`}
        description="Constrains content to design-language max widths and centers it horizontally. Replace ad-hoc max-width utilities with width presets."
        title="Container"
        useCases={layoutUseCases.container}
      >
        <Stack gap={6}>
          {containerWidths.map((width) => (
            <Stack gap={2} key={width}>
              <Label tone="muted">{width}</Label>
              <Container
                className="rounded-md border border-dashed border-border-default bg-surface-hover"
                padding={4}
                width={width}
              >
                <Text variant="sm">Container width=&quot;{width}&quot;</Text>
              </Container>
            </Stack>
          ))}
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Stack"
        bestPractices={layoutBestPractices.stack}
        code={`import { Stack } from '@atlas/ui/layout';

<Stack gap={6} align="start">
  <Heading level={2} variant="3xl">Title</Heading>
  <Text variant="lg">Description</Text>
</Stack>`}
        description="Arranges children in a vertical flex layout with token-driven gap, alignment, and distribution."
        title="Stack"
        useCases={layoutUseCases.stack}
      >
        <Stack gap={8}>
          <DemoSurface label="gap variants">
            <Stack gap={6}>
              {stackGaps.map((gap) => (
                <Stack gap={2} key={gap}>
                  <Label tone="muted">{`gap={${gap}}`}</Label>
                  <Stack gap={gap}>
                    <DemoBlock>First</DemoBlock>
                    <DemoBlock>Second</DemoBlock>
                    <DemoBlock>Third</DemoBlock>
                  </Stack>
                </Stack>
              ))}
            </Stack>
          </DemoSurface>

          <DemoSurface label="align variants">
            <Stack gap={6}>
              {stackAlignments.map((align) => (
                <Stack gap={2} key={align}>
                  <Label tone="muted">{`align="${align}"`}</Label>
                  <Stack align={align} className="min-h-24" gap={2}>
                    <DemoBlock>Aligned item</DemoBlock>
                    <DemoBlock>Aligned item</DemoBlock>
                  </Stack>
                </Stack>
              ))}
            </Stack>
          </DemoSurface>
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Inline"
        bestPractices={layoutBestPractices.inline}
        code={`import { Inline } from '@atlas/ui/layout';

<Inline justify="between" gap={4} className="w-full">
  <Text variant="sm">Updated July 2026</Text>
  <Text variant="sm">Design System</Text>
</Inline>`}
        description="Groups children horizontally with token-driven spacing. Use for metadata rows, controls, and compact action groups."
        title="Inline"
        useCases={layoutUseCases.inline}
      >
        <Stack gap={8}>
          <DemoSurface label='justify="between"'>
            <Inline className="w-full" gap={4} justify="between">
              <Label tone="muted">Section</Label>
              <Label tone="accent">Reference</Label>
            </Inline>
          </DemoSurface>

          <DemoSurface label='justify="center"'>
            <Inline className="w-full" gap={4} justify="center">
              <Label tone="default">Centered</Label>
              <Label tone="default">Actions</Label>
            </Inline>
          </DemoSurface>

          <DemoSurface label="wrap">
            <Inline gap={2} wrap>
              {clusterItems.map((item) => (
                <Label key={`wrap-${item}`} tone="accent">
                  {item}
                </Label>
              ))}
            </Inline>
          </DemoSurface>

          <DemoSurface label="no wrap">
            <Inline className="overflow-x-auto" gap={2} wrap={false}>
              {clusterItems.map((item) => (
                <Label key={`nowrap-${item}`} tone="muted">
                  {item}
                </Label>
              ))}
            </Inline>
          </DemoSurface>
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Cluster"
        bestPractices={layoutBestPractices.cluster}
        code={`import { Cluster } from '@atlas/ui/layout';
import { Label } from '@atlas/ui';

<Cluster gap={2}>
  <Label tone="accent">Design System</Label>
  <Label tone="muted">Reference</Label>
</Cluster>`}
        description="Flows related items across multiple lines while preserving grouping. Ideal for badges, tags, and pills."
        title="Cluster"
        useCases={layoutUseCases.cluster}
      >
        <DemoSurface label="badges, tags, pills">
          <Cluster gap={2}>
            {clusterItems.map((item) => (
              <Label key={item} tone="accent">
                {item}
              </Label>
            ))}
          </Cluster>
        </DemoSurface>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Grid"
        bestPractices={layoutBestPractices.grid}
        code={`import { Grid } from '@atlas/ui/layout';

<Grid columns={2} gap={6}>
  <article>Item</article>
  <article>Item</article>
</Grid>`}
        description="Responsive CSS grid with token-driven gutters. Column presets follow the Atlas 4 / 8 / 12 grid system."
        title="Grid"
        useCases={layoutUseCases.grid}
      >
        <Stack gap={8}>
          {gridColumns.map((columns) => (
            <Stack gap={2} key={columns}>
              <Label tone="muted">{`columns={${columns}}`}</Label>
              <Grid columns={columns} gap={4}>
                {Array.from({ length: columns }, (_, index) => (
                  <DemoCell key={`${columns}-${index}`} />
                ))}
              </Grid>
            </Stack>
          ))}
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Center"
        bestPractices={layoutBestPractices.center}
        code={`import { Center } from '@atlas/ui/layout';

<Center axis="both" className="min-h-32">
  {children}
</Center>`}
        description="Centers children along one or both axes using flexbox. Use inside regions with explicit dimensions."
        title="Center"
        useCases={layoutUseCases.center}
      >
        <Stack gap={6}>
          <DemoSurface label='axis="horizontal"'>
            <Center
              axis="horizontal"
              className="min-h-20 rounded-sm border border-dashed border-border-default"
            >
              <Label tone="accent">Horizontal</Label>
            </Center>
          </DemoSurface>

          <DemoSurface label='axis="vertical"'>
            <Center
              axis="vertical"
              className="min-h-32 rounded-sm border border-dashed border-border-default"
            >
              <Label tone="accent">Vertical</Label>
            </Center>
          </DemoSurface>

          <DemoSurface label='axis="both"'>
            <Center
              axis="both"
              className="min-h-32 rounded-sm border border-dashed border-border-default"
            >
              <Label tone="accent">Both axes</Label>
            </Center>
          </DemoSurface>
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Spacer"
        bestPractices={layoutBestPractices.spacer}
        code={`import { Spacer, Stack } from '@atlas/ui/layout';

<Stack gap={4}>
  <Text variant="base">First block</Text>
  <Spacer size={8} axis="vertical" />
  <Text variant="base">Second block</Text>
</Stack>`}
        description="Inserts fixed, token-driven space along a horizontal or vertical axis. Use when gap alone is not sufficient."
        title="Spacer"
        useCases={layoutUseCases.spacer}
      >
        <Stack gap={8}>
          <DemoSurface label="vertical spacing">
            <Stack gap={2}>
              <DemoBlock>Start</DemoBlock>
              {spacerSizes.map((size) => (
                <Stack gap={2} key={`vertical-${size}`}>
                  <Label tone="muted">{`size={${size}}`}</Label>
                  <Spacer axis="vertical" size={size} />
                </Stack>
              ))}
              <DemoBlock>End</DemoBlock>
            </Stack>
          </DemoSurface>

          <DemoSurface label="horizontal spacing">
            <Inline align="center" className="w-full" gap={2}>
              <DemoBlock>Start</DemoBlock>
              {spacerSizes.map((size) => (
                <Spacer axis="horizontal" key={`horizontal-${size}`} size={size} />
              ))}
              <DemoBlock>End</DemoBlock>
            </Inline>
          </DemoSurface>
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Section"
        bestPractices={layoutBestPractices.section}
        code={`import { Section, Stack } from '@atlas/ui/layout';

<Section space="section" aria-label="Guidelines">
  <Stack gap={6}>{children}</Stack>
</Section>`}
        description="Applies vertical rhythm presets from the design language. Use between major page regions."
        title="Section"
        useCases={layoutUseCases.section}
      >
        <Stack gap={6}>
          {sectionSpaces.map((space) => (
            <Stack gap={2} key={space}>
              <Label tone="muted">{`space="${space}"`}</Label>
              <Section
                className="rounded-md border border-border-subtle"
                space={space}
              >
                <DemoBlock>{space} rhythm</DemoBlock>
              </Section>
            </Stack>
          ))}
        </Stack>
      </ShowcaseSection>
    </>
  );
}
