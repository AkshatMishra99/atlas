import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import {
  Badge,
  Code,
  Heading,
  Label,
  Text,
  type BadgeSize,
  type BadgeVariant,
} from '@atlas/ui';
import { Inline, Stack } from '@atlas/ui/layout';

import { ThemeToggle } from '../../typography/theme-toggle';
import { ShowcaseSection } from '../button/sections/showcase-section';

export const metadata: Metadata = {
  title: 'Badge | Atlas Handbook',
  description: 'Atlas Badge reference for status labels, variants, and sizes.',
};

const variants = [
  { variant: 'neutral', label: 'neutral', copy: 'Draft' },
  { variant: 'primary', label: 'primary', copy: 'Featured' },
  { variant: 'success', label: 'success', copy: 'Active' },
  { variant: 'warning', label: 'warning', copy: 'Pending' },
  { variant: 'danger', label: 'danger', copy: 'Failed' },
] as const satisfies ReadonlyArray<{
  variant: BadgeVariant;
  label: string;
  copy: string;
}>;

const sizes = ['sm', 'md'] as const satisfies ReadonlyArray<BadgeSize>;

const usageSample = `import { Badge } from '@atlas/ui';

<Badge>React</Badge>

<Badge variant="success">Active</Badge>`;

export default function BadgePage(): ReactElement {
  return (
    <>
      <Stack as="header" gap={6}>
        <Heading level={1} variant="hero">
          Badge
        </Heading>
        <Text variant="lg">
          Non-interactive status label for metadata, counts, and semantic state
          indicators.
        </Text>
        <ThemeToggle />
      </Stack>

      <ShowcaseSection
        ariaLabel="Variants"
        description="Semantic color variants for status communication."
        title="Variants"
      >
        <Inline gap={4} wrap>
          {variants.map((item) => (
            <Stack gap={2} key={item.label}>
              <Label tone="muted">{item.label}</Label>
              <Badge variant={item.variant}>{item.copy}</Badge>
            </Stack>
          ))}
        </Inline>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Sizes"
        description="Two density options for inline and prominent use."
        title="Sizes"
      >
        <Inline gap={4} wrap>
          {sizes.map((size) => (
            <Stack gap={2} key={size}>
              <Label tone="muted">{size}</Label>
              <Badge size={size}>React</Badge>
            </Stack>
          ))}
        </Inline>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Examples"
        description="Compose badges inline with text and layout primitives."
        title="Examples"
      >
        <Inline align="center" gap={2}>
          <Text variant="base">Built with</Text>
          <Badge>React</Badge>
          <Badge variant="primary">TypeScript</Badge>
        </Inline>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Accessibility"
        description="Badges are static labels rendered as spans."
        title="Accessibility"
      >
        <Stack as="ul" className="list-disc pl-6" gap={2}>
          <li>
            <Text variant="base">
              Use meaningful text; do not rely on color alone.
            </Text>
          </li>
          <li>
            <Text variant="base">
              For interactive filters, use Chip instead.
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
            variant: neutral | primary | success | warning | danger — size: sm |
            md
          </Text>
        </Stack>
      </ShowcaseSection>
    </>
  );
}
