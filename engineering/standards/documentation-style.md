# Documentation Style

Standards for writing Atlas engineering documentation.

---

## Principles

1. **Clarity over brevity** — Complete sentences. No telegraphic shorthand.
2. **Purpose first** — State why before what.
3. **Single source of truth** — Do not duplicate content across files. Link instead.
4. **Living documents** — Update docs when implementation changes.
5. **Traceability** — Link EWOs, ADRs, reviews, and handbook pages.

---

## File Format

- Use Markdown (`.md`)
- Use kebab-case for filenames: `engineering-workflow.md`
- Use Title Case for document headings
- Include a top-level `#` title

---

## EWO Conventions

- Header fields: Title, Status, Priority, Sprint, Owner
- Sections: Objective, Background, Scope, Out of Scope, Acceptance Criteria, Definition of Done
- Use checkboxes for criteria: `- [ ]` / `- [x]`
- Status values: Planned, In Progress, Review, Complete, Cancelled

---

## Linking

Use relative links within the repository:

```markdown
[Design Language](../../docs/brand/design-language.md)
[EWO-DS-05-001](../ewos/DS-05/EWO-DS-05-001-layout-primitives-foundation.md)
```

---

## Code References

When citing code in reviews or EWOs, reference paths:

```
packages/ui/src/components/layout/stack/stack.tsx
```

---

## Templates

Start new documents from templates in `engineering/templates/`:

| Template | Use |
|----------|-----|
| `ewo-template.md` | Engineering Work Orders |
| `review-template.md` | Engineering reviews |
| `journal-template.md` | Journal entries |
| `adr-template.md` | Architecture Decision Records |
| `component-template.md` | Component README files |
| `handbook-component-page.md` | Handbook design system pages |

---

## What Not to Document

- Chat history (capture in EWOs instead)
- Temporary debugging notes
- Secrets, credentials, or environment values
- Implementation details that belong in code comments only when non-obvious

---

## Related Standards

- [Engineering Workflow](./engineering-workflow.md)
- [Journal README](../../journal/README.md)
- [ADR README](../../adr/README.md)
