import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { Card, Code, Heading, Label, Text } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { ThemeToggle } from '../../typography/theme-toggle';
import { ShowcaseSection } from '../button/sections/showcase-section';

export const metadata: Metadata = {
  title: 'Card | Atlas Handbook',
  description: 'Atlas Card reference for generic content containers.',
};

const usageSample = `import { Card } from '@atlas/ui';

<Card>
  <p>Content</p>
</Card>

<Card elevated>
  <p>Elevated content</p>
</Card>`;

export default function CardPage(): ReactElement {
  return (
    <>
      <Stack as="header" gap={6}>
        <Heading level={1} variant="hero">
          Card
        </Heading>
        <Text variant="lg">
          Generic container used throughout the portfolio for grouped content
          with token-driven surface styling.
        </Text>
        <ThemeToggle />
      </Stack>

      <ShowcaseSection
        ariaLabel="Examples"
        description="Default surface and elevated variants."
        title="Examples"
      >
        <Stack gap={4}>
          <Stack gap={2}>
            <Label tone="muted">default</Label>
            <Card className="p-6">
              <Text variant="base">Standard card with border and surface background.</Text>
            </Card>
          </Stack>
          <Stack gap={2}>
            <Label tone="muted">elevated</Label>
            <Card className="p-6" elevated>
              <Text variant="base">Elevated card with shadow for visual hierarchy.</Text>
            </Card>
          </Stack>
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Accessibility"
        description="Card is a presentational container."
        title="Accessibility"
      >
        <Stack as="ul" className="list-disc pl-6" gap={2}>
          <li>
            <Text variant="base">
              Renders a div by default; use asChild to merge onto a semantic
              element when needed.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Consumers are responsible for heading hierarchy inside the card.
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
            children: ReactNode — className: string — elevated: boolean — asChild:
            boolean
          </Text>
        </Stack>
      </ShowcaseSection>
    </>
  );
}
