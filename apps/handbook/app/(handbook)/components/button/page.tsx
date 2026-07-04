import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { Heading, Text } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { ThemeToggle } from '../../typography/theme-toggle';
import { ButtonAccessibilitySection } from './sections/accessibility';
import { ButtonApiSection } from './sections/api';
import { ButtonSizesSection } from './sections/sizes';
import { ButtonStatesSection } from './sections/states';
import { ButtonVariantsSection } from './sections/variants';

export const metadata: Metadata = {
  title: 'Button | Atlas Handbook',
  description:
    'Atlas Button reference for variants, sizes, states, icons, loading, and accessibility.',
};

export default function ButtonPage(): ReactElement {
  return (
    <>
      <Stack as="header" gap={6}>
        <Heading level={1} variant="hero">
          Button
        </Heading>
        <Text variant="lg">
          The Atlas Button is the primary interactive component for initiating
          user actions. It establishes the reference architecture for
          accessibility, variant hierarchy, and token-driven styling across the
          design system.
        </Text>
        <ThemeToggle />
      </Stack>

      <ButtonVariantsSection />
      <ButtonSizesSection />
      <ButtonStatesSection />
      <ButtonApiSection />
      <ButtonAccessibilitySection />
    </>
  );
}
