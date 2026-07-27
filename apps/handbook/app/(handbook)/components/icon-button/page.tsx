import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import {
  Code,
  Heading,
  IconButton,
  Label,
  Text,
  type IconButtonVariant,
} from '@atlas/ui';
import { Inline, Stack } from '@atlas/ui/layout';

import { ThemeToggle } from '../../typography/theme-toggle';
import { ShowcaseSection } from '../button/sections/showcase-section';

export const metadata: Metadata = {
  title: 'Icon Button | Atlas Handbook',
  description:
    'Atlas IconButton reference for square icon-only actions, variants, and accessibility.',
};

const variants = [
  { variant: 'primary', label: 'primary' },
  { variant: 'secondary', label: 'secondary' },
  { variant: 'outline', label: 'outline' },
  { variant: 'ghost', label: 'ghost' },
  { variant: 'destructive', label: 'destructive' },
] as const satisfies ReadonlyArray<{
  variant: IconButtonVariant;
  label: string;
}>;

const sizes = ['xs', 'sm', 'md', 'lg'] as const;

function DemoIcon(): ReactElement {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 15a3 3 0 100-6 3 3 0 000 6z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

const usageSample = `import { IconButton } from '@atlas/ui';

<IconButton aria-label="Settings" variant="primary" size="md">
  <SettingsIcon aria-hidden="true" />
</IconButton>`;

export default function IconButtonPage(): ReactElement {
  return (
    <>
      <Stack as="header" gap={6}>
        <Heading level={1} variant="hero">
          Icon Button
        </Heading>
        <Text variant="lg">
          Square icon-only button for compact actions. Reuses Button variants
          and requires an accessible name via aria-label.
        </Text>
        <ThemeToggle />
      </Stack>

      <ShowcaseSection
        ariaLabel="Variants"
        description="Same semantic variants as Button, applied to square icon-only controls."
        title="Variants"
      >
        <Inline gap={4} wrap>
          {variants.map((item) => (
            <Stack gap={2} key={item.label}>
              <Label tone="muted">{item.label}</Label>
              <IconButton aria-label={item.label} variant={item.variant}>
                <DemoIcon />
              </IconButton>
            </Stack>
          ))}
        </Inline>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Sizes"
        description="Square sizing aligned to Button density."
        title="Sizes"
      >
        <Inline gap={4} wrap>
          {sizes.map((size) => (
            <Stack gap={2} key={size}>
              <Label tone="muted">{size}</Label>
              <IconButton aria-label={`Size ${size}`} size={size}>
                <DemoIcon />
              </IconButton>
            </Stack>
          ))}
        </Inline>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Examples"
        description="Loading and disabled states mirror Button behavior."
        title="Examples"
      >
        <Inline gap={4} wrap>
          <IconButton aria-label="Settings">
            <DemoIcon />
          </IconButton>
          <IconButton aria-label="Saving" loading>
            <DemoIcon />
          </IconButton>
          <IconButton aria-label="Unavailable" disabled>
            <DemoIcon />
          </IconButton>
        </Inline>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Accessibility"
        description="Icon-only controls must provide an accessible name."
        title="Accessibility"
      >
        <Stack as="ul" className="list-disc pl-6" gap={2}>
          <li>
            <Text variant="base">aria-label is required.</Text>
          </li>
          <li>
            <Text variant="base">
              Icon children are decorative; do not rely on them for naming.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Loading sets aria-busy and preserves layout with a centered
              spinner.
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
            variant: primary | secondary | outline | ghost | destructive — size:
            xs | sm | md | lg — disabled, loading, asChild
          </Text>
        </Stack>
      </ShowcaseSection>
    </>
  );
}
