# Handbook Component Page Template

Template for Atlas Handbook design system pages. Every new or changed `@atlas/ui` component must have a corresponding handbook page validated before production use.

See [ADR-006: Handbook-First](../../adr/ADR-006-handbook-first.md).

---

## Frozen Page Structure

Handbook component pages follow seven sections in this order:

1. **Title** — Component name with handbook metadata
2. **Description** — What the component does and when to use it
3. **Example** — Live rendered showcase with theme toggle
4. **API** — Props and variant reference
5. **Guidelines** — Usage guidance and composition patterns
6. **Accessibility Notes** — WCAG-relevant behavior
7. **Implementation Notes** — Architecture details for contributors

---

## File Location

```
apps/handbook/app/(handbook)/{category}/page.tsx
```

For multi-component categories, use showcase sections within a single page (see Layout and Typography pages).

---

## Page Template

```tsx
import type { Metadata } from 'next';

import { Code, Heading, Label, Text } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { ThemeToggle } from '../typography/theme-toggle';

export const metadata: Metadata = {
  title: '{ComponentName} | Atlas Handbook',
  description: '{Brief description for SEO and page header.}',
};

// --- Showcase data (typed with satisfies) ---

const variants = [
  { variant: 'primary', label: 'primary', copy: 'Primary action' },
  { variant: 'secondary', label: 'secondary', copy: 'Secondary action' },
] as const satisfies ReadonlyArray<{
  variant: {ComponentVariant};
  label: string;
  copy: string;
}>;

// --- Page sections ---

export default function {ComponentName}Page() {
  return (
    <Stack gap={8}>
      {/* 1. Title */}
      <Stack gap={2}>
        <Heading level={1} variant="hero">{ComponentName}</Heading>
        <Text variant="lg">
          {/* 2. Description */}
          {Description of the component and its role in the design system.}
        </Text>
      </Stack>

      <ThemeToggle />

      {/* 3. Example */}
      <Stack gap={4}>
        <Heading level={2} variant="2xl">Examples</Heading>
        {variants.map(({ variant, label, copy }) => (
          <Stack key={variant} gap={2}>
            <Label tone="muted">{label}</Label>
            {/* Live component example */}
            <{ComponentName} variant={variant}>{copy}</{ComponentName}>
          </Stack>
        ))}
      </Stack>

      {/* 4. API */}
      <Stack gap={4}>
        <Heading level={2} variant="2xl">API</Heading>
        <Text variant="base">
          Import from <Code>@atlas/ui</Code>.
        </Text>
        {/* Props table rendered with handbook typography */}
      </Stack>

      {/* 5. Guidelines */}
      <Stack gap={4}>
        <Heading level={2} variant="2xl">Guidelines</Heading>
        <Text variant="base">{Usage guidance.}</Text>
      </Stack>

      {/* 6. Accessibility Notes */}
      <Stack gap={4}>
        <Heading level={2} variant="2xl">Accessibility</Heading>
        <Text variant="base">{Accessibility behavior.}</Text>
      </Stack>

      {/* 7. Implementation Notes */}
      <Stack gap={4}>
        <Heading level={2} variant="2xl">Implementation</Heading>
        <Text variant="base">{Architecture notes for contributors.}</Text>
      </Stack>
    </Stack>
  );
}
```

---

## Section Requirements

### Title

- Use `Heading` with `level={1}` and `variant="hero"`.
- Set `metadata.title` to `{ComponentName} | Atlas Handbook`.

### Description

- One or two sentences explaining purpose and scope.
- Set `metadata.description` for SEO.

### Example

- Render live components — not screenshots.
- Include a `ThemeToggle` to validate dark and light theme behavior.
- Showcase all meaningful variants with `Label` identifiers.
- Use `as const satisfies` for showcase data arrays to preserve type safety.
- Compose examples with layout primitives (`Stack`, `Grid`, `Section`).

### API

- Document import path (`@atlas/ui` or subpath).
- List props with types, defaults, and descriptions.
- Show a code snippet for common usage.

### Guidelines

- When to use the component.
- When to prefer alternatives.
- Composition patterns with layout primitives and related components.

### Accessibility Notes

- Semantic HTML behavior.
- Keyboard interaction for interactive components.
- Focus and ARIA behavior.
- Consumer responsibilities.

### Implementation Notes

- CVA variant structure.
- Token dependencies.
- Server vs Client Component status.
- Link to component README and EWO.

---

## Navigation Registration

After creating a handbook page, register it in the handbook navigation configuration so it appears in the sidebar. Navigation infrastructure is frozen — add entries, do not modify the shell.

---

## Related

- [ADR-006: Handbook-First](../../adr/ADR-006-handbook-first.md)
- [Component Architecture](../standards/component-architecture.md)
- [Component Template](./component-template.md)


---

## Validation Checklist

Before publishing a handbook page:

- Component follows Component Architecture
- Component README completed
- Public API finalized
- Examples validated in both themes
- Accessibility reviewed
- Engineering review completed