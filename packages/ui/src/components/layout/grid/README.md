# Grid

Arranges children in a responsive CSS grid with token-driven gutters.

## Purpose

`Grid` replaces ad-hoc `grid grid-cols-* gap-*` patterns with a responsive column system aligned to the Atlas layout grid (4 / 8 / 12 columns).

## Usage

```tsx
import { Grid } from '@atlas/ui/layout';

<Grid columns={2} gap={6}>
  <article>Item</article>
  <article>Item</article>
</Grid>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `as` | `ElementType` | `'div'` | Polymorphic element |
| `columns` | `1 \| 2 \| 3 \| 4 \| 6 \| 8 \| 12` | `1` | Responsive column count |
| `gap` | `LayoutSpacing` | `4` | Grid gutter spacing |
| `className` | `string` | — | Additional classes |

### Responsive behavior

Column presets collapse to fewer columns on smaller viewports following the Atlas grid system.

## Accessibility

- Does not impose semantic structure. Use `ul`/`li` or `section`/`article` via composition when appropriate.
- Grid layout does not change focus order.
