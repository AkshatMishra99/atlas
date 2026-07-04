import type { ReactElement } from 'react';

import { Button, Label } from '@atlas/ui';
import { Grid, Inline, Stack } from '@atlas/ui/layout';

import { DemoIcon } from './demo-icon';
import { ShowcaseSection } from './showcase-section';

export function ButtonStatesSection(): ReactElement {
  return (
    <>
      <ShowcaseSection
        ariaLabel="States"
        description="Disabled and loading states prevent interaction while preserving layout stability."
        title="States"
      >
        <Grid columns={2} gap={6}>
          <Stack gap={2}>
            <Label tone="muted">default</Label>
            <Button variant="primary">Continue</Button>
          </Stack>
          <Stack gap={2}>
            <Label tone="muted">disabled</Label>
            <Button disabled variant="primary">
              Continue
            </Button>
          </Stack>
          <Stack gap={2}>
            <Label tone="muted">loading</Label>
            <Button loading variant="primary">
              Saving changes
            </Button>
          </Stack>
          <Stack gap={2}>
            <Label tone="muted">full width</Label>
            <Button fullWidth variant="outline">
              Full width action
            </Button>
          </Stack>
        </Grid>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Icons"
        description="Leading and trailing icons supplement the accessible label provided by children."
        title="Icons"
      >
        <Inline gap={4} wrap>
          <Button leftIcon={<DemoIcon />} variant="primary">
            Add entry
          </Button>
          <Button rightIcon={<DemoIcon />} variant="secondary">
            Expand
          </Button>
        </Inline>
      </ShowcaseSection>

      <ShowcaseSection
        ariaLabel="Loading"
        description="Loading disables interaction, sets aria-busy, and preserves button width by keeping label content in layout."
        title="Loading"
      >
        <Inline gap={4} wrap>
          <Button loading variant="primary">
            Processing
          </Button>
          <Button loading variant="outline">
            Submitting form
          </Button>
        </Inline>
      </ShowcaseSection>
    </>
  );
}
