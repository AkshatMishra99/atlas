# Center

Centers children along one or both axes using flexbox.

## Purpose

`Center` replaces ad-hoc `flex items-center justify-center` combinations for aligning content within a parent region.

## Usage

```tsx
import { Center } from '@atlas/ui/layout';

<Center axis="both" className="min-h-dvh">
  {children}
</Center>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `as` | `ElementType` | `'div'` | Polymorphic element |
| `axis` | `'horizontal' \| 'vertical' \| 'both'` | `'both'` | Centering axis |
| `className` | `string` | — | Additional classes |

## Accessibility

- Does not trap focus or alter reading order.
- Avoid using centering as the only means of conveying relationships between elements.
