# EWO-CA-001

**Title:**
Establish Atlas Component Architecture

**Status:**
Approved

**Version:**
1.0

**Approved On:**
2026-07-05

**Priority:**
High

**Sprint:**
Sprint 5

**Owner:**
Akshat Mishra

---

## Objective

Define the engineering standards, folder conventions, implementation requirements, documentation requirements, accessibility expectations, testing strategy, and review process that every Atlas UI component must follow.

This EWO establishes the architectural contract for all future components within `@atlas/ui`.

---

## Background

Atlas has completed the foundational design system, including design tokens, theming, typography, layout primitives, engineering governance, and handbook infrastructure. See [Milestone 003 — Design System Foundation](../milestones/MILESTONE-003-design-system-foundation.md).

As component development begins (DS-06 interactive, DS-07 surface), a standardized architecture is required to ensure consistency, maintainability, and long-term scalability.

---

## Scope

Create engineering documentation covering:

- Component architecture standard
- Folder conventions and file responsibilities
- Public API guidelines
- CVA variant strategy
- Styling and token consumption rules
- Accessibility expectations
- Testing standard
- Documentation requirements
- Review checklist
- Component README template
- Handbook page template
- Cursor context reference

---

## Out of Scope

- Build UI components
- Modify design tokens
- Update layout primitives
- Introduce new visual patterns
- Change frozen public APIs
- CI enforcement of documentation requirements

---

## Implementation Requirements

- Align with existing ADRs ([ADR-003](../../adr/ADR-003-design-tokens.md), [ADR-005](../../adr/ADR-005-tailwind-v4.md), [ADR-006](../../adr/ADR-006-handbook-first.md), [ADR-007](../../adr/ADR-007-layout-primitives.md))
- Reference the design token system and layout primitives rather than redefining them
- Derive folder structure and API conventions from completed layout primitive implementations
- Keep documentation implementation-agnostic where possible
- Follow [Documentation Style](../standards/documentation-style.md) conventions

---

## Acceptance Criteria

- [x] `engineering/standards/component-architecture.md` documents folder structure, public API, CVA, styling, accessibility, documentation, exports, and naming
- [x] `engineering/standards/component-review-checklist.md` provides a complete review checklist
- [x] `engineering/standards/component-testing.md` defines the testing strategy and required categories
- [x] `engineering/templates/component-template.md` provides a reusable component README template
- [x] `engineering/templates/handbook-component-page.md` provides a handbook page template aligned with ADR-006
- [x] `.cursor/context/component-architecture.md` provides a concise agent reference
- [x] Every future component can be implemented by following the documented standards without requiring architectural clarification

---

## Review Checklist

- [x] Standards align with existing ADRs and governance
- [x] Layout primitive patterns referenced as the canonical implementation example
- [x] No redefinition of design tokens or layout primitive behavior
- [x] Documentation is cross-linked and follows documentation style
- [x] Templates are usable without modification for the first DS-06 component
- [x] Cursor context is concise and actionable

---

## Definition of Done

Atlas has a documented component architecture that becomes the mandatory implementation standard for all future UI components. All standards, templates, checklists, and Cursor context are complete and ready to serve as the baseline for DS-06 and DS-07 component work.

---

---

## Related Standards

- Engineering Workflow
- Component Architecture
- Component Review Checklist
- Component Testing

---

## Related ADRs

- ADR-003 — Design Tokens
- ADR-005 — Tailwind CSS v4
- ADR-006 — Handbook First
- ADR-007 — Layout Primitives

## References

- [Component Architecture](../standards/component-architecture.md)
- [Component Review Checklist](../standards/component-review-checklist.md)
- [Component Testing](../standards/component-testing.md)
- [Component Template](../templates/component-template.md)
- [Handbook Component Page Template](../templates/handbook-component-page.md)
- [Cursor Context](../../.cursor/context/component-architecture.md)
- [ADR-003: Design Tokens](../../adr/ADR-003-design-tokens.md)
- [ADR-006: Handbook-First](../../adr/ADR-006-handbook-first.md)
- [ADR-007: Layout Primitives](../../adr/ADR-007-layout-primitives.md)
- [EWO-DS-05-001: Layout Primitives Foundation](../ewos/DS-05/EWO-DS-05-001-layout-primitives-foundation.md)
- [Milestone 003](../milestones/MILESTONE-003-design-system-foundation.md)
