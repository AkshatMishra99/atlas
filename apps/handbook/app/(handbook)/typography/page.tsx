import type { Metadata } from 'next';

import {
  Code,
  Heading,
  Label,
  Text,
  type HeadingLevel,
  type HeadingVariant,
  type LabelTone,
  type TextVariant,
} from '@atlas/ui';
import { Grid, Stack } from '@atlas/ui/layout';

import { ThemeToggle } from './theme-toggle';

export const metadata: Metadata = {
  title: 'Typography | Atlas Handbook',
  description: 'Atlas design system typography reference.',
};

const headingShowcase = [
  {
    variant: 'hero',
    level: 1,
    label: 'hero',
    copy: 'Engineering a personal platform',
  },
  {
    variant: '5xl',
    level: 2,
    label: '5xl',
    copy: 'Architecture before implementation',
  },
  {
    variant: '4xl',
    level: 2,
    label: '4xl',
    copy: 'Documentation-first development',
  },
  {
    variant: '3xl',
    level: 3,
    label: '3xl',
    copy: 'Components before pages',
  },
  {
    variant: '2xl',
    level: 3,
    label: '2xl',
    copy: 'Ship quality, not speed',
  },
  {
    variant: 'xl',
    level: 4,
    label: 'xl',
    copy: 'Maintainable systems over quick wins',
  },
  {
    variant: 'lg',
    level: 4,
    label: 'lg',
    copy: 'Long-term clarity for engineering teams',
  },
] as const satisfies ReadonlyArray<{
  variant: HeadingVariant;
  level: HeadingLevel;
  label: string;
  copy: string;
}>;

const textShowcase = [
  {
    variant: 'xl',
    label: 'xl',
    copy: 'Atlas combines portfolio, case studies, and engineering documentation into one maintainable product.',
  },
  {
    variant: 'lg',
    label: 'lg',
    copy: 'The platform is designed to demonstrate product thinking, technical depth, and architectural maturity.',
  },
  {
    variant: 'base',
    label: 'base',
    copy: 'Readable body copy supports extended technical writing, project narratives, and handbook content without sacrificing clarity.',
  },
  {
    variant: 'sm',
    label: 'sm',
    copy: 'Secondary text works well for supporting details, metadata, and contextual notes within dense documentation.',
  },
  {
    variant: 'xs',
    label: 'xs',
    copy: 'Compact text remains legible for captions, timestamps, and auxiliary information.',
  },
] as const satisfies ReadonlyArray<{
  variant: TextVariant;
  label: string;
  copy: string;
}>;

const labelShowcase = [
  { tone: 'default', label: 'default', copy: 'Section' },
  { tone: 'muted', label: 'muted', copy: 'Updated July 2026' },
  { tone: 'accent', label: 'accent', copy: 'Design System' },
  { tone: 'danger', label: 'danger', copy: 'Breaking Change' },
] as const satisfies ReadonlyArray<{
  tone: LabelTone;
  label: string;
  copy: string;
}>;

const blockCodeSample = `import { Heading, Text } from '@atlas/ui';

export function Example() {
  return (
    <Heading level={2} variant="2xl">
      Atlas
    </Heading>
  );
}`;

export default function TypographyPage() {
  return (
    <>
      <Stack as="header" gap={6}>
        <Heading level={1} variant="hero">
          Typography
        </Heading>
        <Text variant="lg">
          Reference page for Atlas typography primitives. Use this page to
          validate hierarchy, tone, readability, and theme behavior before
          broader design system rollout.
        </Text>
        <ThemeToggle />
      </Stack>

      <Stack aria-label="Headings" as="section" gap={8}>
          <Heading level={2} variant="3xl">
            Headings
          </Heading>
          <Stack gap={8}>
            {headingShowcase.map((item) => (
              <Stack
                as="article"
                key={item.label}
                className="border-b border-border-subtle pb-10 last:border-b-0 last:pb-0"
                gap={3}
              >
                <Label tone="muted">{item.label}</Label>
                <Heading level={item.level} variant={item.variant}>
                  {item.copy}
                </Heading>
              </Stack>
            ))}
          </Stack>
      </Stack>

      <Stack aria-label="Text" as="section" gap={8}>
          <Heading level={2} variant="3xl">
            Text
          </Heading>
          <Stack gap={8}>
            {textShowcase.map((item) => (
              <Stack as="article" gap={3} key={item.label}>
                <Label tone="muted">{item.label}</Label>
                <Text variant={item.variant}>{item.copy}</Text>
              </Stack>
            ))}
          </Stack>
      </Stack>

      <Stack aria-label="Labels" as="section" gap={8}>
          <Heading level={2} variant="3xl">
            Labels
          </Heading>
          <Grid columns={2} gap={6}>
            {labelShowcase.map((item) => (
              <Stack
                as="article"
                key={item.label}
                className="rounded-md border border-border-subtle bg-surface-primary p-6"
                gap={3}
              >
                <Label tone="muted">{item.label}</Label>
                <Label tone={item.tone}>{item.copy}</Label>
              </Stack>
            ))}
          </Grid>
      </Stack>

      <Stack aria-label="Code" as="section" gap={8}>
          <Heading level={2} variant="3xl">
            Code
          </Heading>

          <Stack as="article" gap={3}>
            <Label tone="muted">inline</Label>
            <Text variant="base">
              Install dependencies with{' '}
              <Code inline>pnpm install @atlas/ui</Code> and start the dev server
              using <Code inline>pnpm dev</Code>.
            </Text>
          </Stack>

          <Stack as="article" gap={3}>
            <Label tone="muted">block</Label>
            <Code>{blockCodeSample}</Code>
          </Stack>
      </Stack>
    </>
  );
}
