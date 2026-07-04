# ADR-007: Layout Primitives in `@atlas/ui/layout`

**Status:**
Accepted

**Date:**
2026-07-05

---

## Context

Atlas applications used ad-hoc Flexbox and Grid utility combinations for structure. This produced inconsistent spacing, duplicated layout logic, and magic width values outside the design language. A shared layout primitive layer was required before interactive and surface components scale across the handbook and web applications.

---

## Decision

Implement **headless, token-driven layout primitives** exported through `@atlas/ui/layout`.

**Primitives**

| Primitive | Purpose |
|-----------|---------|
| `Container` | Max-width constraints and horizontal centering |
| `Stack` | Vertical flex layout |
| `Inline` | Horizontal flex layout |
| `Cluster` | Wrapping horizontal groups |
| `Grid` | Responsive CSS grid |
| `Section` | Vertical rhythm spacing |
| `Center` | Flex centering |
| `Spacer` | Fixed token-based space |

**Design constraints**

- Layout behavior only — no visual styling responsibilities
- Spacing exclusively from DS-01 tokens
- Polymorphic `as` prop for semantic HTML
- CVA variants with `cn()` for class composition
- README documentation per primitive
- Vitest test suite for rendering, props, classes, and accessibility

**Container widths** map to frozen design language values (hero, content, documentation, reading, wide, full).

---

## Alternatives Considered

### Raw Tailwind utilities in applications

Continue using `flex`, `grid`, and `max-w-*` directly in pages.

Rejected because it prevents systematic layout, duplicates patterns, and bypasses token discipline.

### Third-party layout libraries

Every Layout wrappers or Chakra-style layout components.

Rejected to maintain full control over APIs, token integration, and bundle size.

### Single `Box` primitive

One polymorphic component with many props.

Rejected because explicit primitives (`Stack`, `Grid`, `Section`) communicate intent and reduce prop complexity.

---

## Consequences

### Positive

- Consistent layout language across Atlas applications
- Token-first spacing with no hardcoded values
- Handbook layout showcase enables visual regression testing
- Composable, accessible, headless primitives
- Test coverage guards against regressions

### Negative

- Developers must learn primitive APIs instead of reaching for utilities
- Some responsive patterns still require `className` overrides

---

## References

- [`packages/ui/src/components/layout/`](../packages/ui/src/components/layout/)
- [`apps/handbook/app/(handbook)/layout/page.tsx`](../apps/handbook/app/(handbook)/layout/page.tsx)
- [EWO-DS-05-001](../engineering/ewos/DS-05/EWO-DS-05-001-layout-primitives-foundation.md)
- [EWO-DS-05-005](../engineering/ewos/DS-05/EWO-DS-05-005-layout-showcase.md) — Layout showcase
- [EWO-DS-05-006](../engineering/ewos/DS-05/EWO-DS-05-006-layout-tests.md) — Layout test suite
- [ADR-003](./ADR-003-design-tokens.md)
- [ADR-006](./ADR-006-handbook-first.md)
