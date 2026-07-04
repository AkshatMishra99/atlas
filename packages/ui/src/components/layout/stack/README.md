# Stack

Arranges children in a vertical flex layout with token-driven spacing.

## Purpose

`Stack` replaces ad-hoc `flex flex-col gap-*` patterns with a consistent, token-driven vertical layout primitive.

## Usage

```tsx
import { Stack } from '@atlas/ui/layout';

<Stack gap={6} align="start">
  <Heading level={1} variant="hero">Title</Heading>
  <Text variant="lg">Description</Text>
</Stack>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `as` | `ElementType` | `'div'` | Polymorphic element |
| `gap` | `LayoutSpacing` | `4` | Spacing between children |
| `align` | `LayoutAlign` | `'stretch'` | Cross-axis alignment |
| `justify` | `LayoutJustify` | `'start'` | Main-axis distribution |
| `className` | `string` | — | Additional classes |

## Accessibility

- Preserves document order of children.
- Does not alter focus order or keyboard interaction.
- Use semantic elements via `as` when structure carries meaning (for example `ul` with `li` children).
