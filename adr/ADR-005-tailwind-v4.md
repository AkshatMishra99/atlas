# ADR-005: Adopt Tailwind CSS v4 with Shared Config

**Status:**
Accepted

**Date:**
2026-07-04

---

## Context

Atlas requires a utility-first styling layer that integrates with design tokens, supports Server Components, and scales across multiple applications in the monorepo. Tailwind CSS v4 introduces CSS-first configuration and improved performance characteristics suited to a token-driven design system.

---

## Decision

Adopt **Tailwind CSS v4** with a shared configuration package at `@atlas/config`.

**Structure**

- `packages/config/tailwind/styles.css` — Shared Tailwind entry point
- `packages/config/tailwind/atlas-theme.css` — Maps Atlas CSS variables to Tailwind `@theme inline`
- `packages/config/tailwind/postcss.config.mjs` — Shared PostCSS configuration

**Supporting utilities**

- `cn()` in `@atlas/ui` — `clsx` + `tailwind-merge` for class composition
- `class-variance-authority` (CVA) for component variants

Applications import the shared stylesheet in `globals.css` and declare `@source` paths for component scanning.

---

## Alternatives Considered

### Tailwind CSS v3

Continue with JavaScript-based `tailwind.config.ts`.

Rejected because v4's CSS-first configuration aligns with the CSS variable theme architecture and reduces configuration duplication.

### Per-app Tailwind configuration

Independent Tailwind setup in each application.

Rejected because token bridges and design system utilities must remain consistent.

### CSS Modules only

No utility framework.

Rejected because the design system requires rapid, token-aligned composition and CVA integration.

---

## Consequences

### Positive

- Token-aligned utilities across all applications
- Shared configuration reduces drift
- CVA integration enables systematic component variants
- `cn()` prevents conflicting utility classes

### Negative

- Tailwind v4 is newer with a smaller ecosystem of examples
- `@source` directives must be maintained per application

---

## References

- [`packages/config/tailwind/`](../packages/config/tailwind/)
- [`packages/ui/src/lib/cn.ts`](../packages/ui/src/lib/cn.ts)
- [ADR-003](./ADR-003-design-tokens.md)
- [ADR-004](./ADR-004-theme-architecture.md)
