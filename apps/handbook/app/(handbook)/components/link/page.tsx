import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { Code, Heading, Link, Label, Text, type LinkVariant } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { ThemeToggle } from '../../typography/theme-toggle';
import { ShowcaseSection } from '../button/sections/showcase-section';

export const metadata: Metadata = {
  title: 'Link | Atlas Handbook',
  description:
    'Atlas Link reference for navigation, variants, and external link behavior.',
};

const variants = [
  { variant: 'default', label: 'default', copy: 'Documentation' },
  { variant: 'muted', label: 'muted', copy: 'Last updated today' },
  { variant: 'primary', label: 'primary', copy: 'View project' },
  { variant: 'inherit', label: 'inherit', copy: 'Inherited color' },
] as const satisfies ReadonlyArray<{
  variant: LinkVariant;
  label: string;
  copy: string;
}>;

const usageSample = `import { Link } from '@atlas/ui';

<Link href="/projects">Projects</Link>

<Link external href="https://github.com">
  GitHub
</Link>`;

export default function LinkPage(): ReactElement {
  return (
    <>
      <Stack as="header" gap={6}>
        <Heading level={1} variant="hero">
          Link
        </Heading>
        <Text variant="lg">
          Token-driven navigation link for internal routing via Next.js Link and
          external anchors with optional external icon.
        </Text>
        <ThemeToggle />
      </Stack>

      <ShowcaseSection
        ariaLabel="Variants"
        description="Underline appears on hover for all variants."
        title="Variants"
      >
        <Stack gap={4}>
          {variants.map((item) => (
            <Stack gap={2} key={item.label}>
              <Label tone="muted">{item.label}</Label>
              <Link href="/components/link" variant={item.variant}>
                {item.copy}
              </Link>
            </Stack>
          ))}
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Examples"
        description="External links open in a new tab with security attributes."
        title="Examples"
      >
        <Stack gap={4}>
          <Link href="/components/button">Internal link</Link>
          <Link external href="https://github.com">
            External link
          </Link>
          <Link external href="https://github.com" showExternalIcon={false}>
            External without icon
          </Link>
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Accessibility"
        description="Links use native anchor semantics with visible focus styles."
        title="Accessibility"
      >
        <Stack as="ul" className="list-disc pl-6" gap={2}>
          <li>
            <Text variant="base">
              Children provide the accessible name.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Focus ring uses token-aligned focus-visible utilities.
            </Text>
          </li>
          <li>
            <Text variant="base">
              External links include rel=&quot;noopener noreferrer&quot;.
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
            variant: default | muted | primary | inherit — external,
            showExternalIcon, href (required)
          </Text>
        </Stack>
      </ShowcaseSection>
    </>
  );
}
