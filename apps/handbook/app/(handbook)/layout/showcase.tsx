import type { ReactNode } from 'react';

import { Label, Text } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

interface DemoSurfaceProps {
  readonly label?: string;
  readonly children: ReactNode;
}

export function DemoSurface({
  label,
  children,
}: DemoSurfaceProps): React.ReactElement {
  return (
    <Stack
      className="rounded-md border border-border-subtle bg-surface-primary p-4"
      gap={2}
    >
      {label ? <Label tone="muted">{label}</Label> : null}
      {children}
    </Stack>
  );
}

export function DemoCell(): React.ReactElement {
  return (
    <Stack className="rounded-sm bg-surface-hover px-3 py-2 text-center text-sm text-text-secondary">
      Cell
    </Stack>
  );
}

export function DemoBlock({
  children,
}: {
  readonly children: ReactNode;
}): React.ReactElement {
  return (
    <Stack className="rounded-sm bg-surface-hover px-4 py-3 text-sm text-text-primary">
      {children}
    </Stack>
  );
}

export const layoutBestPractices = {
  container:
    'Prefer Container width presets over arbitrary max-width utilities. Match width to content type: documentation for handbook pages, reading for long-form text.',
  stack:
    'Use Stack for vertical rhythm between related elements. Choose gap from the spacing token scale only.',
  inline:
    'Use Inline for horizontal groups such as metadata, actions, or controls. Enable wrap when content may overflow on small screens.',
  cluster:
    'Use Cluster for tags, badges, and pill groups that should flow onto multiple lines while staying grouped.',
  grid:
    'Use Grid for structured multi-column layouts. Rely on responsive column presets instead of ad-hoc grid classes.',
  center:
    'Use Center to align content within a region. Pair with an explicit min-height when centering vertically.',
  spacer:
    'Use Spacer for fixed token-based space. Prefer Stack or Inline gap when spacing between siblings uniformly.',
  section:
    'Use Section for vertical rhythm between page regions. Select space presets from the design language scale.',
} as const;

export const layoutUseCases = {
  container: [
    'Handbook documentation columns',
    'Hero content bands',
    'Readable article widths',
  ],
  stack: [
    'Page headers and descriptions',
    'Form field groups',
    'Card content hierarchy',
  ],
  inline: [
    'Theme toggles and action groups',
    'Metadata rows',
    'Toolbar controls',
  ],
  cluster: [
    'Skill tags',
    'Status badges',
    'Filter chips',
  ],
  grid: [
    'Feature grids',
    'Card collections',
    'Label showcase panels',
  ],
  center: [
    'Empty states',
    'Loading regions',
    'Hero focal points',
  ],
  spacer: [
    'Separating unrelated blocks',
    'Toolbar spacing',
    'Custom rhythm outside Stack gap',
  ],
  section: [
    'Handbook page sections',
    'Marketing content bands',
    'Documentation chapters',
  ],
} as const;
