# Engineering Work Orders (EWOs)

Engineering Work Orders define scoped implementation work for Atlas. Each EWO is a specification — not a chat transcript — that engineers and agents can execute against.

---

## When to Create an EWO

Create an EWO when work:

- Introduces new architecture or shared infrastructure
- Spans multiple files or packages
- Requires explicit acceptance criteria
- Needs review and sign-off
- Should be traceable in the engineering record

Small fixes, typo corrections, and single-line changes do not require an EWO.

---

## Naming Convention

```
EWO-{CATEGORY}-{NUMBER}
```

| Category | Directory | Examples |
|----------|-----------|----------|
| `DS-05` | `DS-05/` | Layout primitives |
| `DS-06` | `DS-06/` | Interactive components |
| `DS-07` | `DS-07/` | Surface components |
| `MAINT` | `MAINT/` | Maintenance and restoration |
| `PLATFORM` | `PLATFORM/` | Governance, tooling, documentation |
| `COMPONENT` | `COMPONENT/` | Component architecture and standards |
| `ENG` | `PLATFORM/` | Engineering process (use `PLATFORM/`) |

File naming:

```
EWO-{CATEGORY}-{NUMBER}-{short-slug}.md
```

Example: `EWO-DS-05-001-layout-primitives-foundation.md`

---

## Lifecycle

| Status | Meaning |
|--------|---------|
| Planned | Scoped but not started |
| In Progress | Active implementation |
| Review | Implementation complete, awaiting review |
| Complete | Accepted and merged |
| Cancelled | Superseded or abandoned |

Update the EWO status when work advances. Archive completed EWOs in place — do not delete them.

---

## Template

Use [`TEMPLATE.md`](./TEMPLATE.md) or [`../templates/ewo-template.md`](../templates/ewo-template.md).

---

## Index

### DS-05 — Layout Primitives

| EWO | Title | Status |
|-----|-------|--------|
| [EWO-DS-05-001](./DS-05/EWO-DS-05-001-layout-primitives-foundation.md) | Layout Primitives Foundation | Complete |

### MAINT — Maintenance

| EWO | Title | Status |
|-----|-------|--------|
| [EWO-MAINT-001](./MAINT/EWO-MAINT-001-restore-handbook-navigation.md) | Restore Handbook Navigation | Complete |

### PLATFORM — Governance

| EWO | Title | Status |
|-----|-------|--------|
| [EWO-ENG-001](./PLATFORM/EWO-ENG-001-engineering-documentation-foundation.md) | Engineering Documentation Foundation | Complete |

### COMPONENT — Component Architecture

| EWO | Title | Status |
|-----|-------|--------|
| [EWO-CA-001](./COMPONENT/EWO-CA-001-component-architecture.md) | Establish Atlas Component Architecture | Complete |

### DS-06 — Interactive Components

_No EWOs filed yet._ See [DS-06/README.md](./DS-06/README.md).

### DS-07 — Surface Components

_No EWOs filed yet._ See [DS-07/README.md](./DS-07/README.md).

---

## EWO Lifecycle

Every Engineering Work Order follows the lifecycle below.

| Status | Meaning |
|----------|---------|
| Planned | Work has been defined but not started |
| In Progress | Active implementation |
| Review | Awaiting engineering review |
| Approved | Review completed and accepted |
| Merged | Changes merged into the main branch |

An EWO should not move directly from **Planned** to **Complete**. Reviews are mandatory for all implementation work.
