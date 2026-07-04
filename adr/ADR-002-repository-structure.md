# ADR-002: Adopt a Feature-Oriented Repository Structure

**Status:**
Accepted

**Date:**
2026-07-03

---

## Context

Atlas contains multiple applications, shared packages, product documentation, engineering governance artifacts, architectural decisions, journals, and structured content. Without a predictable top-level structure, navigation, onboarding, and long-term maintainability degrade as the platform grows.

---

## Decision

Organize the repository into clear top-level domains, each with a single responsibility:

| Directory | Responsibility |
|-----------|----------------|
| `apps/` | Deployable applications |
| `packages/` | Shared libraries and tooling |
| `docs/` | Product and design documentation |
| `engineering/` | EWOs, reviews, standards, and templates |
| `journal/` | Engineering journal entries |
| `adr/` | Architecture Decision Records |
| `content/` | Structured professional content |

Applications and packages follow feature-oriented internal structures. Shared abstractions live in packages — not duplicated across apps.

---

## Alternatives Considered

### Flat repository structure

All source files at the repository root with minimal grouping.

Rejected because it does not scale and obscures ownership boundaries.

### Domain-less folder organization

Grouping by file type rather than domain.

Rejected because it fragments related artifacts and complicates feature development.

### Multiple repositories

Splitting apps, packages, and documentation across repositories.

Rejected in favor of the monorepo strategy defined in ADR-001.

---

## Consequences

### Positive

- Clear ownership and discoverability
- Easier onboarding for contributors and agents
- Scalable structure as new apps and packages are added

### Negative

- More top-level directories to learn initially
- Requires discipline to place new artifacts in the correct domain

---

## References

- [ADR-001](./ADR-001-turborepo-monorepo.md)
- [`engineering/README.md`](../engineering/README.md)
- [`README.md`](../README.md)
