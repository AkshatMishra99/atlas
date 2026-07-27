import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { Button, Code, Heading, Panel, Text } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { ThemeToggle } from '../../typography/theme-toggle';
import { ShowcaseSection } from '../button/sections/showcase-section';

export const metadata: Metadata = {
  title: 'Panel | Atlas Handbook',
  description: 'Atlas Panel reference for structured content sections.',
};

const usageSample = `import { Panel } from '@atlas/ui';

<Panel>
  <Panel.Header>
    <Panel.Title>Settings</Panel.Title>
    <Panel.Description>Manage your preferences.</Panel.Description>
  </Panel.Header>
  <Panel.Content>
    <p>Content goes here.</p>
  </Panel.Content>
  <Panel.Footer>
    <button type="button">Save</button>
  </Panel.Footer>
</Panel>`;

export default function PanelPage(): ReactElement {
  return (
    <>
      <Stack as="header" gap={6}>
        <Heading level={1} variant="hero">
          Panel
        </Heading>
        <Text variant="lg">
          Structured content section with a compound component API. Uses Card
          internally for consistent surface styling.
        </Text>
        <ThemeToggle />
      </Stack>

      <ShowcaseSection
        ariaLabel="Examples"
        description="Full compound composition with header, content, and footer."
        title="Examples"
      >
        <Panel>
          <Panel.Header>
            <Panel.Title>Project Overview</Panel.Title>
            <Panel.Description>
              Summary of the current project status and next steps.
            </Panel.Description>
          </Panel.Header>
          <Panel.Content>
            <Text variant="base">
              Atlas is a production-quality engineering platform built with
              Next.js, TypeScript, and a token-driven design system.
            </Text>
          </Panel.Content>
          <Panel.Footer>
            <Button size="sm">View details</Button>
          </Panel.Footer>
        </Panel>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Accessibility"
        description="Panel provides structured heading hierarchy."
        title="Accessibility"
      >
        <Stack as="ul" className="list-disc pl-6" gap={2}>
          <li>
            <Text variant="base">
              Panel.Title renders an h3 for consistent section heading levels.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Pair title with Panel.Description for supporting context.
            </Text>
          </li>
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="API"
        description="Compound component API."
        title="API"
      >
        <Stack gap={4}>
          <Code>{usageSample}</Code>
          <Text variant="sm">
            Panel — children, className — Panel.Header — Panel.Title —
            Panel.Description — Panel.Content — Panel.Footer
          </Text>
        </Stack>
      </ShowcaseSection>
    </>
  );
}
