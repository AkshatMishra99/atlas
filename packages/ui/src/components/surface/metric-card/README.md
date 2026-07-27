# MetricCard

Portfolio statistics display for key metrics.

## Usage

```tsx
import { MetricCard } from '@atlas/ui';

<MetricCard label="Projects Delivered" value="50+" />

<MetricCard
  label="Users"
  value="100K+"
  description="Across all platforms"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | — | Metric label (required) |
| `value` | `string` | — | Metric value (required) |
| `icon` | `ReactNode` | — | Optional leading icon |
| `trend` | `ReactNode` | — | Optional trend indicator |
| `description` | `string` | — | Supporting description |
| `className` | `string` | — | Additional CSS classes |

## Related

- EWO-DS-07-001
- Handbook — `/components/metric-card`
