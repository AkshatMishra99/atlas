# Component Architecture (Cursor Reference)

Version: 1.0

Status: Active

Derived from:
engineering/standards/component-architecture.md

---

Concise reference for implementing Atlas UI components. Full standard: `engineering/standards/component-architecture.md`.

---

## Package

- `@atlas/ui` — typography, brand, interactive, surface
- `@atlas/ui/layout` — layout primitives (frozen)

Do not modify frozen public APIs without an ADR.

---

## Folder Structure (per component)

```
packages/ui/src/components/{category}/{component-name}/
├── {name}.tsx
├── {name}.types.ts
├── {name}.variants.ts
├── index.ts
└── README.md
```

Tests: `{category}/__tests__/{category}.test.tsx`

---

## Public API

- Named function export: `export function Button(...)`
- `{Name}OwnProps` + `{Name}Props` (polymorphic via `PolymorphicProps` when needed)
- All props `readonly`
- `className` merged via `cn()`
- Defaults in CVA `defaultVariants`
- Server Component by default; `'use client'` only for interaction
- No `any`, no default exports

---

## CVA + Styling

- Variants in `{name}.variants.ts`
- Base classes in first `cva()` argument
- Token-aligned Tailwind utilities only — no hardcoded values, no inline styles
- Shared variant maps in `{category}/shared/`
- Compose: `cn(variants({ ... }), className)`

---

## Layout

Use `@atlas/ui/layout` primitives (Stack, Grid, Section, etc.). Do not reimplement layout logic.

---

## Accessibility

- Semantic HTML first; ARIA only when native elements are insufficient
- Keyboard operable + visible focus (interactive)
- `prefers-reduced-motion` for animations
- README Accessibility section required

---

## Documentation

1. Component README — use `engineering/templates/component-template.md`
2. Handbook page — use `engineering/templates/handbook-component-page.md`
3. Frozen handbook sections: Title, Description, Example, API, Guidelines, Accessibility Notes, Implementation Notes

---

## Testing

Vitest + Testing Library in `{category}/__tests__/`.

Required: rendering, variant classes, defaults, polymorphic `as`, className merge, a11y attribute forwarding.

Run: `pnpm --filter @atlas/ui test`

---

## Exports

Named exports in component `index.ts` → category `index.ts` → package subpath.

Consumers import from `@atlas/ui` or `@atlas/ui/layout` only — no deep imports.

---

## Naming

- Directories/files: kebab-case
- Components/types: PascalCase
- CVA exports: `{name}Variants`
- Variant values: lowercase (`'primary'`, `'sm'`)

---

## Before Completing

Use `engineering/standards/component-review-checklist.md`.

Quality gates: typecheck → test → build → handbook validation.

---

## References

- ADR-003 (tokens), ADR-005 (Tailwind/CVA), ADR-006 (handbook-first), ADR-007 (layout)
- Layout reference: `packages/ui/src/components/layout/stack/`
- EWO: `engineering/ewos/COMPONENT/EWO-CA-001-component-architecture.md`
