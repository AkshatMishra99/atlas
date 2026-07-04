# Section

Applies vertical rhythm spacing to a semantic section of content.

## Purpose

`Section` replaces ad-hoc vertical padding utilities with rhythm presets from the frozen design language.

## Usage

```tsx
import { Section, Stack } from '@atlas/ui/layout';

<Section space="section" aria-label="Headings">
  <Stack gap={8}>
    {children}
  </Stack>
</Section>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `as` | `ElementType` | `'section'` | Polymorphic element |
| `space` | `'component' \| 'block' \| 'section' \| 'page'` | `'section'` | Vertical rhythm preset |
| `className` | `string` | — | Additional classes |

### Space presets

| Variant | Token | Value |
|---------|-------|-------|
| `component` | `py-6` | 1.5rem |
| `block` | `py-8` | 2rem |
| `section` | `py-20` | 5rem |
| `page` | `py-24` | 6rem |

## Accessibility

- Defaults to a semantic `<section>` element.
- Provide `aria-label` or an associated heading when multiple sections exist on a page.
