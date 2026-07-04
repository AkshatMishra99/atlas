# ADR-003: Centralize Design Tokens in `@atlas/ui`

**Status:**
Accepted

**Date:**
2026-07-04

---

## Context

Atlas requires a consistent visual language across applications. Ad-hoc colors, spacing, typography, and motion values lead to drift, inconsistent UI, and difficult theme changes. A single source of truth for design values is required before components and layouts scale.

---

## Decision

Centralize all design tokens in `packages/ui/src/tokens/` and export them through `@atlas/ui`.

**Token categories**

- Colors — semantic groups (`background`, `surface`, `text`, `accent`, status)
- Typography — families, weights, and size scale
- Spacing — discrete scale (`0` through `32`)
- Radius — border radius scale
- Shadows — elevation scale
- Motion — duration and easing

Tokens are defined as readonly TypeScript objects using `satisfies` for type safety. They are converted to CSS custom properties for runtime theming.

**Rules**

- No hardcoded design values in application or component code
- All spacing, color, typography, and motion must originate from tokens
- Token changes require documentation updates and follow the design language freeze policy

---

## Alternatives Considered

### Tailwind defaults only

Rely on Tailwind's built-in scale without a token abstraction layer.

Rejected because semantic naming, theme switching, and cross-package consistency require an explicit token model.

### CSS-only token files

Define tokens exclusively in CSS without TypeScript exports.

Rejected because TypeScript consumers, theme generation, and compile-time validation require a shared programmatic source.

### Per-application token definitions

Duplicate token files in each app.

Rejected because it violates the monorepo sharing model and guarantees drift.

---

## Consequences

### Positive

- Single source of truth for all design values
- Type-safe token consumption in TypeScript
- Foundation for theme architecture and layout primitives
- Enforces systematic design language

### Negative

- New visual values require token additions rather than one-off utilities
- Token freeze policy limits rapid experimentation after v1

---

## References

- [`packages/ui/src/tokens/`](../packages/ui/src/tokens/)
- [`docs/brand/design-language.md`](../docs/brand/design-language.md)
- [ADR-004](./ADR-004-theme-architecture.md)
