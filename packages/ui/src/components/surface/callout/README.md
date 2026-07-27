# Callout

Highlighted informational block with semantic variants.

## Usage

```tsx
import { Callout } from '@atlas/ui';

<Callout variant="info">
  <Callout.Title>Note</Callout.Title>
  <Callout.Description>This is an informational message.</Callout.Description>
</Callout>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | — | Callout content (required) |
| `variant` | `CalloutVariant` | `'info'` | Semantic color variant |
| `icon` | `ReactNode` | — | Optional leading icon |
| `className` | `string` | — | Additional CSS classes |

## Variants

`info` | `success` | `warning` | `danger`

## Related

- EWO-DS-07-001
- Handbook — `/components/callout`
