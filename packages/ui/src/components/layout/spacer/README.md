# Spacer

Inserts fixed, token-driven space between elements.

## Purpose

`Spacer` replaces ad-hoc empty `div` elements with explicit width or height using Atlas spacing tokens.

## Usage

```tsx
import { Spacer } from '@atlas/ui/layout';

<Stack gap={4}>
  <Text variant="base">Content</Text>
  <Spacer size={8} axis="vertical" />
  <Text variant="base">More content</Text>
</Stack>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `as` | `ElementType` | `'div'` | Polymorphic element |
| `size` | `LayoutSpacing` | — | Spacing amount (required) |
| `axis` | `'horizontal' \| 'vertical'` | `'vertical'` | Direction of space |
| `className` | `string` | — | Additional classes |

## Accessibility

- Renders with `aria-hidden="true"` because spacers are presentational.
- Do not use `Spacer` to convey semantic separation; use headings, sections, or text structure instead.
