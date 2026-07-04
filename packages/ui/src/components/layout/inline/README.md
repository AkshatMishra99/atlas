# Inline

Arranges children in a horizontal flex layout with token-driven spacing.

## Purpose

`Inline` replaces ad-hoc `flex flex-row gap-*` patterns for horizontal grouping of related items such as actions, metadata, or controls.

## Usage

```tsx
import { Inline } from '@atlas/ui/layout';

<Inline gap={2} align="center">
  <Label tone="muted">Updated</Label>
  <Text variant="sm">July 2026</Text>
</Inline>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `as` | `ElementType` | `'div'` | Polymorphic element |
| `gap` | `LayoutSpacing` | `4` | Spacing between children |
| `align` | `LayoutAlign` | `'center'` | Cross-axis alignment |
| `justify` | `LayoutJustify` | `'start'` | Main-axis distribution |
| `wrap` | `boolean` | `false` | Allow children to wrap |
| `className` | `string` | — | Additional classes |

## Accessibility

- Preserves document order of children.
- For grouped controls, prefer a native grouping element via `as` (for example `role="group"` with an accessible name).
