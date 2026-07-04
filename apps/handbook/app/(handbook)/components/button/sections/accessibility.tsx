import type { ReactElement } from 'react';

import { Text } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { ShowcaseSection } from './showcase-section';

export function ButtonAccessibilitySection(): ReactElement {
  return (
    <>
      <ShowcaseSection
        ariaLabel="Guidelines"
        description="Buttons initiate actions. Use semantic variants to express hierarchy and reserve destructive styling for dangerous operations."
        title="Best Practices"
      >
        <Stack as="ul" className="list-disc pl-6" gap={2}>
          <li>
            <Text variant="base">
              Use one primary action per surface when possible.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Group related actions with Inline or Cluster layout primitives.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Keep labels concise and action-oriented.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Use loading state for async operations instead of changing label
              text arbitrarily.
            </Text>
          </li>
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Anti-patterns"
        description="Avoid patterns that break semantics, accessibility, or design system consistency."
        title="Anti-patterns"
      >
        <Stack as="ul" className="list-disc pl-6" gap={2}>
          <li>
            <Text variant="base">
              Do not use Button for navigation — use Link instead.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Do not apply custom colors or spacing outside design tokens.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Do not remove focus styles or rely on color alone for state.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Do not use icon-only buttons without an accessible name in v1.
            </Text>
          </li>
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Accessibility"
        description="The Button meets the Atlas accessibility contract for keyboard use, focus visibility, and assistive technology semantics."
        title="Accessibility"
      >
        <Stack as="ul" className="list-disc pl-6" gap={2}>
          <li>
            <Text variant="base">
              Keyboard: Tab, Shift+Tab, Enter, and Space.
            </Text>
          </li>
          <li>
            <Text variant="base">
              Visible focus ring via token-aligned focus-visible utilities.
            </Text>
          </li>
          <li>
            <Text variant="base">
              aria-disabled and disabled when interaction is blocked.
            </Text>
          </li>
          <li>
            <Text variant="base">aria-busy while loading.</Text>
          </li>
          <li>
            <Text variant="base">
              Children must provide an accessible name.
            </Text>
          </li>
        </Stack>
      </ShowcaseSection>
    </>
  );
}
