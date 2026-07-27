import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import {
  Callout,
  Code,
  Heading,
  Label,
  Text,
  type CalloutVariant,
} from '@atlas/ui';
import { Inline, Stack } from '@atlas/ui/layout';

import { ThemeToggle } from '../../typography/theme-toggle';
import { ShowcaseSection } from '../button/sections/showcase-section';

export const metadata: Metadata = {
  title: 'Callout | Atlas Handbook',
  description: 'Atlas Callout reference for highlighted informational blocks.',
};

const variants = [
  { variant: 'info', label: 'info', title: 'Note', copy: 'General information.' },
  {
    variant: 'success',
    label: 'success',
    title: 'Success',
    copy: 'Operation completed successfully.',
  },
  {
    variant: 'warning',
    label: 'warning',
    title: 'Warning',
    copy: 'Review before proceeding.',
  },
  {
    variant: 'danger',
    label: 'danger',
    title: 'Error',
    copy: 'Something went wrong.',
  },
] as const satisfies ReadonlyArray<{
  variant: CalloutVariant;
  label: string;
  title: string;
  copy: string;
}>;

const usageSample = `import { Callout } from '@atlas/ui';

<Callout variant="info">
  <Callout.Title>Note</Callout.Title>
  <Callout.Description>General information.</Callout.Description>
</Callout>`;

export default function CalloutPage(): ReactElement {
  return (
    <>
      <Stack as="header" gap={6}>
        <Heading level={1} variant="hero">
          Callout
        </Heading>
        <Text variant="lg">
          Highlighted informational block with semantic variants and optional
          icon support.
        </Text>
        <ThemeToggle />
      </Stack>

      <ShowcaseSection
        ariaLabel="Variants"
        description="Semantic color variants with left border accent."
        title="Variants"
      >
        <Stack gap={4}>
          {variants.map((item) => (
            <Stack gap={2} key={item.label}>
              <Label tone="muted">{item.label}</Label>
              <Callout variant={item.variant}>
                <Callout.Title>{item.title}</Callout.Title>
                <Callout.Description>{item.copy}</Callout.Description>
              </Callout>
            </Stack>
          ))}
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Examples"
        description="Callout with an optional leading icon."
        title="Examples"
      >
        <Callout
          icon={
            <Inline align="center" className="size-5" justify="center">
              i
            </Inline>
          }
          variant="info"
        >
          <Callout.Title>Did you know?</Callout.Title>
          <Callout.Description>
            Icons are decorative and marked aria-hidden.
          </Callout.Description>
        </Callout>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Accessibility"
        description="Callout uses note semantics for supplementary content."
        title="Accessibility"
      >
        <Stack as="ul" className="list-disc pl-6" gap={2}>
          <li>
            <Text variant="base">
              Renders as aside with role=&quot;note&quot; for screen readers.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Do not rely on color alone; include descriptive title and
              description text.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Optional icons are aria-hidden decorative elements.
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
            variant: info | success | warning | danger — icon: ReactNode —
            Callout.Title — Callout.Description
          </Text>
        </Stack>
      </ShowcaseSection>
    </>
  );
}
