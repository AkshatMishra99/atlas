# Architecture Decision Records

Architecture Decision Records (ADRs) document significant technical decisions made during the development of Atlas.

ADRs explain **why** decisions were made, making the architecture easier to understand, review, and maintain.

---

## Format

All ADRs follow the frozen template in [`TEMPLATE.md`](./TEMPLATE.md).

Required sections:

- Context
- Decision
- Alternatives Considered
- Consequences
- References

---

## Numbering

ADRs are numbered sequentially and never renumbered once accepted.

```
ADR-{NUMBER}-{short-slug}.md
```

Example: `ADR-007-layout-primitives.md`

| Number | Title | Status |
|--------|-------|--------|
| [ADR-001](./ADR-001-turborepo-monorepo.md) | Adopt a Turborepo Monorepo Architecture | Accepted |
| [ADR-002](./ADR-002-repository-structure.md) | Adopt a Feature-Oriented Repository Structure | Accepted |
| [ADR-003](./ADR-003-design-tokens.md) | Centralize Design Tokens in `@atlas/ui` | Accepted |
| [ADR-004](./ADR-004-theme-architecture.md) | CSS Variable Theme Architecture | Accepted |
| [ADR-005](./ADR-005-tailwind-v4.md) | Adopt Tailwind CSS v4 with Shared Config | Accepted |
| [ADR-006](./ADR-006-handbook-first.md) | Handbook-First Component Validation | Accepted |
| [ADR-007](./ADR-007-layout-primitives.md) | Layout Primitives in `@atlas/ui/layout` | Accepted |

---

## Creating a New ADR

1. Copy [`TEMPLATE.md`](./TEMPLATE.md).
2. Assign the next sequential number.
3. Name the file `ADR-{NUMBER}-{short-slug}.md`.
4. Set status to `Proposed` until reviewed.
5. Update this README index when accepted.

---

## Related Documentation

- [`engineering/templates/adr-template.md`](../engineering/templates/adr-template.md) — Mirror of frozen template
- [`engineering/standards/documentation-style.md`](../engineering/standards/documentation-style.md)
- [`MILESTONES.md`](../MILESTONES.md)
