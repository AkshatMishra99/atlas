# {ComponentName}

{One-sentence description of what the component does and which problem it solves.}

---

## Purpose

{Explain why this component exists in the Atlas design system. Reference which ad-hoc pattern it replaces, if applicable.}

---

## Usage

```tsx
import { {ComponentName} } from '@atlas/ui';
// or: import { {ComponentName} } from '@atlas/ui/layout';

<{ComponentName} {prop}="{value}">
  {children or content}
</{ComponentName}>
```

### With Layout Primitives

```tsx
import { {ComponentName} } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

<Stack gap={4}>
  <{ComponentName} {prop}="{value}">Example</{ComponentName}>
</Stack>
```

---

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `{propName}` | `{Type}` | `{default or —}` | {Description} |
| `className` | `string` | — | Additional CSS classes merged via `cn()` |
| `as` | `ElementType` | `'{defaultElement}'` | Polymorphic element (if supported) |

---

## Variants

| Variant | Values | Default | Description |
|---------|--------|---------|-------------|
| `{variantName}` | `{value1}`, `{value2}` | `{default}` | {Description} |

---

## Guidelines

- {When to use this component}
- {When to prefer an alternative}
- {Composition guidance with layout primitives or other components}

---

## Accessibility

- {Semantic element rendered by default}
- {Keyboard interaction behavior — for interactive components}
- {Focus management notes — if applicable}
- {Screen reader behavior}
- {ARIA attributes applied automatically — if applicable}
- {Known limitations or required consumer responsibilities}

---

## Related

- [Component Architecture](../../standards/component-architecture.md)
- [{RelatedComponent} README](../{related-component}/README.md)
- [Handbook page]({handbook-path})


---

## Traceability

Originating EWO

- EWO-XXX

Related ADRs

- ADR-XXX

Handbook Page

- apps/handbook/...

Review

- REV-XXXX