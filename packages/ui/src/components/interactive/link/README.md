# Link

Token-driven navigation link with Next.js routing support.

## Usage

```tsx
import { Link } from '@atlas/ui';

<Link href="/projects">Projects</Link>

<Link external href="https://github.com">
  GitHub
</Link>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | — | Link label (required) |
| `href` | `string` | — | Destination URL (required) |
| `variant` | `LinkVariant` | `'default'` | Visual style |
| `external` | `boolean` | `false` | Render as external anchor |
| `showExternalIcon` | `boolean` | `external` | Show external link icon |

## Variants

`default` | `muted` | `primary` | `inherit`

## Accessibility

- Underline on hover for visual affordance.
- Token-aligned `focus-visible` ring.
- External links set `target="_blank"` and `rel="noopener noreferrer"`.

## Related

- EWO-DS-06-002
- Handbook — `/components/link`
