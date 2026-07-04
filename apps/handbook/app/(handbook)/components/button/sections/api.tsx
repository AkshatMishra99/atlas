import type { ReactElement } from 'react';

import { Code, Label, Text } from '@atlas/ui';
import { Grid, Stack } from '@atlas/ui/layout';

import { ShowcaseSection } from './showcase-section';

const usageSample = `import { Button } from '@atlas/ui';

<Button variant="primary" size="md">
  Save changes
</Button>`;

export function ButtonApiSection(): ReactElement {
  return (
    <>
      <ShowcaseSection
        ariaLabel="API"
        description="Import from @atlas/ui. The public API is frozen for v1.0."
        title="API Reference"
      >
        <Stack gap={4}>
          <Code>{usageSample}</Code>
          <Grid columns={2} gap={4}>
            <Stack gap={2}>
              <Label tone="muted">variant</Label>
              <Text variant="sm">
                primary | secondary | outline | ghost | destructive
              </Text>
            </Stack>
            <Stack gap={2}>
              <Label tone="muted">size</Label>
              <Text variant="sm">xs | sm | md | lg</Text>
            </Stack>
            <Stack gap={2}>
              <Label tone="muted">disabled</Label>
              <Text variant="sm">boolean</Text>
            </Stack>
            <Stack gap={2}>
              <Label tone="muted">loading</Label>
              <Text variant="sm">boolean</Text>
            </Stack>
            <Stack gap={2}>
              <Label tone="muted">leftIcon / rightIcon</Label>
              <Text variant="sm">ReactNode</Text>
            </Stack>
            <Stack gap={2}>
              <Label tone="muted">fullWidth</Label>
              <Text variant="sm">boolean</Text>
            </Stack>
            <Stack gap={2}>
              <Label tone="muted">type</Label>
              <Text variant="sm">button | submit | reset</Text>
            </Stack>
            <Stack gap={2}>
              <Label tone="muted">asChild</Label>
              <Text variant="sm">boolean</Text>
            </Stack>
          </Grid>
        </Stack>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Implementation"
        description="Server Component by default. Variants are defined with CVA and design tokens only."
        title="Implementation Notes"
      >
        <Stack gap={2}>
          <Text variant="base">
            Source: packages/ui/src/components/interactive/button/
          </Text>
          <Text variant="base">Originating EWO: EWO-DS-06-001</Text>
          <Text variant="base">
            Related ADRs: ADR-003, ADR-004, ADR-005, ADR-007
          </Text>
        </Stack>
      </ShowcaseSection>
    </>
  );
}
