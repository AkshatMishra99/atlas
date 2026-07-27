# Chip

Interactive toggle or filter control. Unlike Badge, Chip accepts user interaction.

## Usage

```tsx
import { Chip } from '@atlas/ui';

<Chip>React</Chip>

<Chip selected variant="outlined">
  TypeScript
</Chip>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | — | Chip label (required) |
| `variant` | `ChipVariant` | `'filled'` | Visual style |
| `selected` | `boolean` | `false` | Selected state |
| `disabled` | `boolean` | `false` | Prevent interaction |
| `leftIcon` | `ReactNode` | — | Leading icon |
| `rightIcon` | `ReactNode` | — | Trailing icon |

## Variants

`filled` | `outlined`

## Accessibility

- Renders a native `<button>` with `aria-pressed` for selection state.
- Keyboard: Tab, Enter, and Space.

## Related

- EWO-DS-06-002
- Handbook — `/components/chip`
