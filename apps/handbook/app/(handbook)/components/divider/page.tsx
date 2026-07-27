import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { Code, Divider, Heading, Text } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { ThemeToggle } from '../../typography/theme-toggle';
import { ShowcaseSection } from '../button/sections/showcase-section';

export const metadata: Metadata = {
  title: 'Divider | Atlas Handbook',
  description:
    'Atlas Divider reference for horizontal, vertical, and labeled separators.',
};

const usageSample = `import { Divider } from '@atlas/ui';

<Divider />

<Divider orientation="vertical" />

<Divider>OR</Divider>`;

export default function DividerPage(): ReactElement {
  return (
    <>
      <Stack as="header" gap={6}>
        <Heading level={1} variant="hero">
          Divider
        </Heading>
        <Text variant="lg">
          Visual separator for content sections with optional center label.
        </Text>
        <ThemeToggle />
      </Stack>

      <ShowcaseSection
        ariaLabel="Examples"
        description="Horizontal, vertical, and labeled dividers."
        title="Examples"
      >
        <Stack gap={8}>
          <Stack gap={4}>
            <Text variant="sm">Horizontal</Text>
            <Divider />
          </Stack>
          <Stack gap={4}>
            <Text variant="sm">Labeled</Text>
            <Divider>OR</Divider>
          </Stack>
          <Stack gap={4}>
            <Text variant="sm">Vertical</Text>
            <div className="flex h-16 items-stretch">
              <Divider orientation="vertical" />
            </div>
          </Stack>
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Accessibility"
        description="Dividers use semantic separator roles where appropriate."
        title="Accessibility"
      >
        <Stack as="ul" className="list-disc pl-6" gap={2}>
          <li>
            <Text variant="base">
              Horizontal dividers without labels render as hr elements.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Labeled and vertical dividers use role=&quot;separator&quot; with
              aria-orientation.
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
            orientation: horizontal | vertical — optional children for center
            label
          </Text>
        </Stack>
      </ShowcaseSection>
    </>
  );
}
