# Button

Primary interactive component for initiating user actions across Atlas applications.

---

## Purpose

The Atlas Button communicates user intent and action hierarchy through semantic variants. It is the reference implementation for interaction, accessibility, and token-driven styling in the design system.

Buttons initiate actions. Navigation belongs to the Link component.

---

## Usage

```tsx
import { Button } from '@atlas/ui';

<Button variant="primary" size="md">
  Save changes
</Button>
```

### With Layout Primitives

```tsx
import { Button } from '@atlas/ui';
import { Inline, Stack } from '@atlas/ui/layout';

<Stack gap={4}>
  <Inline gap={2}>
    <Button variant="primary">Confirm</Button>
    <Button variant="outline">Cancel</Button>
  </Inline>
</Stack>
```

### With Icons

```tsx
<Button leftIcon={<PlusIcon aria-hidden="true" />} variant="primary">
  Add project
</Button>
```

### Loading

```tsx
<Button loading variant="primary">
  Saving
</Button>
```

### asChild

```tsx
<Button asChild variant="secondary">
  <a href="/handbook">Open handbook</a>
</Button>
```

---

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | — | Button label (required) |
| `variant` | `ButtonVariant` | `'primary'` | Visual hierarchy |
| `size` | `ButtonSize` | `'md'` | Component size |
| `disabled` | `boolean` | `false` | Prevent interaction |
| `loading` | `boolean` | `false` | Display loading state and disable interaction |
| `leftIcon` | `ReactNode` | — | Leading icon |
| `rightIcon` | `ReactNode` | — | Trailing icon |
| `fullWidth` | `boolean` | `false` | Stretch to container width |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native button type |
| `asChild` | `boolean` | `false` | Render using Slot pattern |
| `className` | `string` | — | Additional CSS classes merged via `cn()` |

---

## Variants

| Variant | Values | Default | Description |
|---------|--------|---------|-------------|
| `variant` | `primary`, `secondary`, `outline`, `ghost`, `destructive` | `primary` | Action hierarchy |
| `size` | `xs`, `sm`, `md`, `lg` | `md` | Density and prominence |

---

## Guidelines

- Use `primary` for the main call-to-action on a surface.
- Use `secondary`, `outline`, or `ghost` for supporting actions.
- Use `destructive` only for irreversible or dangerous actions.
- Prefer a native `<button>` for actions; use `asChild` only when composition requires a different element.
- Do not use Button for navigation — use Link instead.
- Compose action groups with `Inline` or `Cluster` from `@atlas/ui/layout`.

---

## Accessibility

- Renders a native `<button>` by default with an accessible name from `children`.
- Supports keyboard interaction: Tab, Shift+Tab, Enter, and Space.
- Visible focus ring uses token-aligned `focus-visible` utilities.
- Sets `disabled` and `aria-disabled` when `disabled` or `loading` is true.
- Sets `aria-busy` when `loading` is true.
- Loading preserves button width by keeping label content in layout with `invisible`.
- Icon slots are decorative; ensure `children` provides the accessible name.
- Icon-only buttons are out of scope for v1 and require an accessible label when added.

---

## Related

- Component Architecture — `engineering/standards/component-architecture.md`
- DSPEC-001 Button — `engineering/dspecs/DSPEC-001-button.md`
- Handbook page — `/components/button`

---

## Traceability

Originating EWO

- EWO-DS-06-001

Related ADRs

- ADR-003 — Design Tokens
- ADR-004 — Theme Architecture
- ADR-005 — Tailwind CSS v4
- ADR-007 — Layout Primitives

Handbook Page

- `/components/button`

Review

- Pending engineering review
