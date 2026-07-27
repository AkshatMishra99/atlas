# IconButton

Square icon-only button for compact actions. Reuses Button variants and interaction patterns.

## Usage

```tsx
import { IconButton } from '@atlas/ui';

<IconButton aria-label="Settings" variant="primary" size="md">
  <SettingsIcon aria-hidden="true" />
</IconButton>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | — | Icon element (required) |
| `aria-label` | `string` | — | Accessible name (required) |
| `variant` | `ButtonVariant` | `'primary'` | Visual hierarchy |
| `size` | `ButtonSize` | `'md'` | Square dimensions |
| `disabled` | `boolean` | `false` | Prevent interaction |
| `loading` | `boolean` | `false` | Show spinner and disable |
| `asChild` | `boolean` | `false` | Render using Slot pattern |

## Accessibility

- Requires `aria-label` — no text children.
- Icon slot is decorative (`aria-hidden`).
- Supports `disabled`, `loading`, `aria-busy`, and `aria-disabled`.

## Related

- EWO-DS-06-002
- Handbook — `/components/icon-button`
