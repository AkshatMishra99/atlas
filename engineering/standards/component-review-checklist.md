# Component Review Checklist

Version: 1.0

Status: Active

Last Updated: 2026-07-05

---

Use this checklist when reviewing design system component implementations, EWO completions, and pull requests that add or modify `@atlas/ui` components.

For the architectural standard, see [Component Architecture](./component-architecture.md).

---

## Scope and Traceability

- [ ] Changes match the linked EWO or stated intent
- [ ] No unrelated diffs or scope creep
- [ ] EWO acceptance criteria are satisfied
- [ ] Breaking changes have an ADR or migration plan

---

## Folder Structure

- [ ] Component directory follows `{category}/{component-name}/` pattern
- [ ] Required files present: `{name}.tsx`, `{name}.types.ts`, `{name}.variants.ts`, `index.ts`, `README.md`
- [ ] Shared utilities live in `{category}/shared/` only when reused by multiple components
- [ ] Tests live in `{category}/__tests__/`

---

## Public API

- [ ] Named function export (no default exports)
- [ ] Props use `readonly` fields
- [ ] `{Name}OwnProps` and `{Name}Props` pattern followed
- [ ] Polymorphic `as` prop used where semantic HTML flexibility is required
- [ ] `className` prop accepted and merged via `cn()`
- [ ] Defaults defined in CVA `defaultVariants`
- [ ] No `any` types
- [ ] No disabled ESLint or TypeScript rules
- [ ] Server Component by default; `'use client'` only when interaction requires it

---

## Variants and Styling

- [ ] CVA used for variant composition
- [ ] All visual values originate from design tokens
- [ ] No hardcoded colors, spacing, typography, or motion values
- [ ] No inline styles
- [ ] No arbitrary Tailwind values outside frozen design language exceptions
- [ ] Classes composed exclusively through `cn()`
- [ ] Layout structure uses `@atlas/ui/layout` primitives where applicable
- [ ] Component renders correctly in dark and light themes

---

## Accessibility

- [ ] Semantic HTML element chosen appropriately
- [ ] Keyboard operable (interactive components)
- [ ] Visible focus states present (interactive components)
- [ ] ARIA used only when native HTML is insufficient
- [ ] `prefers-reduced-motion` respected for animations
- [ ] README Accessibility section is complete and accurate

---

## Documentation

- [ ] Component README follows [component template](../templates/component-template.md)
- [ ] Props table matches the public API
- [ ] Usage example imports from the correct public export path
- [ ] Handbook page created or updated per [handbook template](../templates/handbook-component-page.md)
- [ ] Handbook page follows frozen structure: Title, Description, Example, API, Guidelines, Accessibility Notes, Implementation Notes

---

## Exports

- [ ] Component exported through the correct public path (`@atlas/ui` or subpath)
- [ ] Component and type exports present in component `index.ts`
- [ ] Category barrel re-exports updated
- [ ] Package subpath export updated if a new category subpath is introduced
- [ ] No deep imports required by consumers

---

## Testing

- [ ] Test suite covers rendering and children
- [ ] Variant props verified through class assertions
- [ ] Polymorphic rendering tested where applicable
- [ ] Accessibility attributes forwarded and tested
- [ ] `className` merge verified
- [ ] Tests pass: `pnpm --filter @atlas/ui test`

---

## Build and Quality Gates

- [ ] TypeScript compiles: `pnpm --filter @atlas/ui typecheck`
- [ ] Monorepo build passes
- [ ] Handbook renders the component page without errors
- [ ] No new unnecessary dependencies

---

## Review Outcome

| Outcome | Action |
|---------|--------|
| All items pass | Approve — update EWO status to Complete |
| Minor findings | Request changes — document in PR or review note |
| Architecture deviation | Block — requires ADR or standard update before merge |

---

## Related Standards

- [Component Architecture](./component-architecture.md)
- [Component Testing](./component-testing.md)
- [Code Review Process](./code-review-process.md)
