import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { Chip, Code, Heading, Label, Text, type ChipVariant } from '@atlas/ui';
import { Inline, Stack } from '@atlas/ui/layout';

import { ThemeToggle } from '../../typography/theme-toggle';
import { ShowcaseSection } from '../button/sections/showcase-section';

export const metadata: Metadata = {
  title: 'Chip | Atlas Handbook',
  description:
    'Atlas Chip reference for interactive filters, selection, and variants.',
};

const variants = ['filled', 'outlined'] as const satisfies ReadonlyArray<ChipVariant>;

const usageSample = `import { Chip } from '@atlas/ui';

<Chip>React</Chip>

<Chip selected variant="outlined">
  TypeScript
</Chip>`;

export default function ChipPage(): ReactElement {
  return (
    <>
      <Stack as="header" gap={6}>
        <Heading level={1} variant="hero">
          Chip
        </Heading>
        <Text variant="lg">
          Interactive toggle or filter control. Unlike Badge, Chip accepts user
          interaction and supports a selected state.
        </Text>
        <ThemeToggle />
      </Stack>

      <ShowcaseSection
        ariaLabel="Variants"
        description="Filled and outlined styles for filters and toggles."
        title="Variants"
      >
        <Stack gap={6}>
          {variants.map((variant) => (
            <Stack gap={4} key={variant}>
              <Label tone="muted">{variant}</Label>
              <Inline gap={2} wrap>
                <Chip variant={variant}>React</Chip>
                <Chip selected variant={variant}>
                  TypeScript
                </Chip>
                <Chip disabled variant={variant}>
                  Disabled
                </Chip>
              </Inline>
            </Stack>
          ))}
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Examples"
        description="Chips support optional leading and trailing icons."
        title="Examples"
      >
        <Inline gap={2} wrap>
          <Chip leftIcon={<span aria-hidden="true">★</span>}>Featured</Chip>
          <Chip rightIcon={<span aria-hidden="true">×</span>} selected>
            Selected
          </Chip>
        </Inline>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Accessibility"
        description="Chips render as buttons with aria-pressed for selection."
        title="Accessibility"
      >
        <Stack as="ul" className="list-disc pl-6" gap={2}>
          <li>
            <Text variant="base">
              Keyboard: Tab, Enter, and Space.
            </Text>
          </li>
          <li>
            <Text variant="base">
              aria-pressed reflects the selected state.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Icon slots are decorative; label text provides the name.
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
            variant: filled | outlined — selected, disabled, leftIcon,
            rightIcon
          </Text>
        </Stack>
      </ShowcaseSection>
    </>
  );
}
