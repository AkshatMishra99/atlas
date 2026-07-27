# Badge

Non-interactive status label for metadata, counts, and state indicators.

## Usage

```tsx
import { Badge } from '@atlas/ui';

<Badge>React</Badge>

<Badge variant="success">Active</Badge>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | — | Badge label (required) |
| `variant` | `BadgeVariant` | `'neutral'` | Semantic color |
| `size` | `BadgeSize` | `'md'` | Density |

## Variants

`neutral` | `primary` | `success` | `warning` | `danger`

## Sizes

`sm` | `md`

## Related

- EWO-DS-06-002
- Handbook — `/components/badge`
