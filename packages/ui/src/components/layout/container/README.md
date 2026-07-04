# Container

Constrains content width and optionally applies inline padding using Atlas spacing tokens.

## Purpose

`Container` establishes consistent maximum widths from the frozen design language and centers content horizontally. Use it to replace ad-hoc `max-w-*` and `mx-auto` combinations.

## Usage

```tsx
import { Container } from '@atlas/ui/layout';

<Container width="documentation" padding={8}>
  {children}
</Container>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `as` | `ElementType` | `'div'` | Polymorphic element |
| `width` | `'hero' \| 'content' \| 'documentation' \| 'reading' \| 'wide' \| 'full'` | `'content'` | Maximum width preset |
| `padding` | `LayoutSpacing` | — | Uniform padding from spacing tokens |
| `className` | `string` | — | Additional classes |

### Width presets

| Variant | Max width |
|---------|-----------|
| `hero` | 75rem (1200px) |
| `content` | 47.5rem (760px) |
| `documentation` | 45rem (720px) |
| `reading` | 42.5rem (680px) |
| `wide` | 60rem (960px) |
| `full` | No max-width constraint |

## Accessibility

- Does not impose semantic roles. Choose an appropriate `as` value when a landmark is required.
- Does not affect reading order or focus behavior.
