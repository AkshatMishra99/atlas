# Cluster

Groups related items in a wrapping horizontal flex layout.

## Purpose

`Cluster` replaces ad-hoc `flex flex-wrap gap-*` patterns for groups of tags, actions, or metadata that should flow onto multiple lines while staying visually grouped.

## Usage

```tsx
import { Cluster } from '@atlas/ui/layout';

<Cluster gap={2}>
  <Label tone="accent">Design System</Label>
  <Label tone="muted">Reference</Label>
</Cluster>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `as` | `ElementType` | `'div'` | Polymorphic element |
| `gap` | `LayoutSpacing` | `4` | Spacing between children |
| `align` | `LayoutAlign` | `'center'` | Cross-axis alignment |
| `justify` | `LayoutJustify` | `'start'` | Main-axis distribution |
| `className` | `string` | — | Additional classes |

## Accessibility

- Preserves document order of children.
- Use `nav`, `ul`, or other semantic containers via `as` when the cluster represents navigation or a list.
