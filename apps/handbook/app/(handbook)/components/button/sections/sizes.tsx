import type { ReactElement } from 'react';

import { Button, Label, type ButtonSize } from '@atlas/ui';
import { Inline, Stack } from '@atlas/ui/layout';

import { ShowcaseSection } from './showcase-section';

const sizeShowcase = [
  { size: 'xs', label: 'xs', copy: 'Extra small' },
  { size: 'sm', label: 'sm', copy: 'Small' },
  { size: 'md', label: 'md', copy: 'Medium' },
  { size: 'lg', label: 'lg', copy: 'Large' },
] as const satisfies ReadonlyArray<{
  size: ButtonSize;
  label: string;
  copy: string;
}>;

export function ButtonSizesSection(): ReactElement {
  return (
    <ShowcaseSection
      ariaLabel="Sizes"
      description="Size presets align with compact, default, and prominent action placement."
      title="Sizes"
    >
      <Inline gap={4} wrap>
        {sizeShowcase.map((item) => (
          <Stack gap={2} key={item.label}>
            <Label tone="muted">{item.label}</Label>
            <Button size={item.size} variant="primary">
              {item.copy}
            </Button>
          </Stack>
        ))}
      </Inline>
    </ShowcaseSection>
  );
}
