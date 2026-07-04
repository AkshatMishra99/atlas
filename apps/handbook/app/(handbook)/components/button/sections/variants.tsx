import type { ReactElement } from 'react';

import { Button, Label, type ButtonVariant } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { ShowcaseSection } from './showcase-section';

const variantShowcase = [
  { variant: 'primary', label: 'primary', copy: 'Save changes' },
  { variant: 'secondary', label: 'secondary', copy: 'View details' },
  { variant: 'outline', label: 'outline', copy: 'Filter results' },
  { variant: 'ghost', label: 'ghost', copy: 'Dismiss' },
  { variant: 'destructive', label: 'destructive', copy: 'Delete project' },
] as const satisfies ReadonlyArray<{
  variant: ButtonVariant;
  label: string;
  copy: string;
}>;

export function ButtonVariantsSection(): ReactElement {
  return (
    <ShowcaseSection
      ariaLabel="Variants"
      description="Semantic variants communicate action hierarchy. Prefer variants over custom styling."
      title="Variants"
    >
      <Stack gap={6}>
        {variantShowcase.map((item) => (
          <Stack gap={2} key={item.label}>
            <Label tone="muted">{item.label}</Label>
            <Button variant={item.variant}>{item.copy}</Button>
          </Stack>
        ))}
      </Stack>
    </ShowcaseSection>
  );
}
