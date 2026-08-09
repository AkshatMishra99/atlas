# Engineering Standards

Engineering Standards define the mandatory implementation and review practices for Atlas.

Unlike Architecture Decision Records (ADRs), which capture architectural decisions, Engineering Standards describe how contributors should implement, document, test, and review the codebase.

---

## Active Standards

| Standard | Purpose |
|-----------|---------|
| Engineering Workflow | Sprint lifecycle, branching strategy, engineering process |
| Component Architecture | Folder structure, public APIs, variants, styling, accessibility |
| Admin Component Architecture | Reusable admin CMS framework, forms, tables, actions, validation |
| Component Review Checklist | Pull request and engineering review checklist |
| Component Testing | Testing strategy and quality gates |
| Documentation Style | Formatting, templates, documentation conventions |

---

## Relationship to Other Documents

```
ADR
        ↓
Engineering Standards
        ↓
Engineering Work Orders
        ↓
Implementation
        ↓
Engineering Review
```

---

## Lifecycle

Engineering Standards evolve over time.

Minor improvements update the document version.

Major architectural changes require a new ADR before the standard is modified.

Current Version

1.0