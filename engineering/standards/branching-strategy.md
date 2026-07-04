# Branching Strategy

Atlas uses a trunk-based workflow with short-lived feature branches.

---

## Branches

| Branch | Purpose |
|--------|---------|
| `main` | Production-ready trunk. Always deployable. |
| `feature/*` | Feature and EWO implementation work |
| `fix/*` | Bug fixes and maintenance |
| `docs/*` | Documentation-only changes |

---

## Naming Convention

```
feature/{area}-{short-description}
fix/{area}-{short-description}
docs/{area}-{short-description}
```

Examples:

```
feature/ds-05-layout-primitives
fix/handbook-navigation-404
docs/ewo-eng-001-foundation
```

---

## Workflow

1. Branch from `main`.
2. Implement against an EWO or documented scope.
3. Keep branches short-lived — merge within the sprint when possible.
4. Open a pull request with EWO reference in the description.
5. Merge to `main` after review approval.

---

## Commit Messages

Write clear, complete sentences. Focus on **why**, not only what.

```
Add layout primitives foundation for Atlas design system.

Implements Container, Stack, Grid, and related headless primitives
exported through @atlas/ui/layout. Closes EWO-DS-05-001.
```

---

## Protected Rules

- Do not force-push to `main`.
- Do not merge work that fails typecheck or build.
- Do not merge design system components without handbook validation.

---

## Related Standards

- [Engineering Workflow](./engineering-workflow.md)
- [Code Review Process](./code-review-process.md)
