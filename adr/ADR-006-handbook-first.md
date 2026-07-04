# ADR-006: Handbook-First Component Validation

**Status:**
Accepted

**Date:**
2026-07-04

---

## Context

Atlas is a documentation-first engineering platform. Design system components must be validated visually, interactively, and across themes before they are consumed in production applications. Shipping components directly to the portfolio app without a reference surface increases regression risk and documentation debt.

---

## Decision

Adopt a **handbook-first** development workflow for all design system work.

**Rules**

1. Every new or changed `@atlas/ui` component must be validated in `apps/handbook` before production use.
2. The handbook is the canonical visual reference — not Storybook or ad-hoc demo pages.
3. Handbook pages follow the frozen page structure: Title, Description, Example, API, Guidelines, Accessibility Notes, Implementation Notes.
4. Showcase pages (Typography, Layout) serve as regression surfaces for visual and theme verification.
5. The handbook shell, navigation registry, and layout are frozen infrastructure — pages compose within the shell.

**Applications**

- `apps/handbook` — Design system reference (port 3001)
- `apps/web` — Production application (consumes validated components)

---

## Alternatives Considered

### Storybook

Dedicated component development environment.

Rejected to avoid an additional dependency, configuration surface, and documentation split. The handbook is both documentation and validation.

### Web app as primary reference

Validate components directly in the portfolio application.

Rejected because production pages mix content concerns with design system validation, making regression detection harder.

### Documentation-only handbook

Handbook as prose without live component examples.

Rejected because visual regression and theme verification require live rendered examples.

---

## Consequences

### Positive

- Components are documented and validated together
- Dark and light theme behavior is verified before production use
- Handbook serves as living documentation and QA surface
- Reduces design system drift between docs and implementation

### Negative

- Additional effort to create handbook pages per component
- Handbook infrastructure must remain stable to avoid rework

---

## References

- [`apps/handbook/`](../apps/handbook/)
- [`docs/brand/design-language.md`](../docs/brand/design-language.md)
- [EWO-MAINT-001](../engineering/ewos/MAINT/EWO-MAINT-001-restore-handbook-navigation.md)
- [ADR-007](./ADR-007-layout-primitives.md)
