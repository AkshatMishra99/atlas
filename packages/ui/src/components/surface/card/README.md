# Card

Generic container used throughout the portfolio for grouped content.

## Usage

```tsx
import { Card } from '@atlas/ui';

<Card>
  <p>Content</p>
</Card>

<Card elevated>
  <p>Elevated content</p>
</Card>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | — | Card content (required) |
| `className` | `string` | — | Additional CSS classes |
| `elevated` | `boolean` | `false` | Apply elevated surface and shadow |
| `asChild` | `boolean` | `false` | Merge props onto child element |

## Related

- EWO-DS-07-001
- Handbook — `/components/card`
