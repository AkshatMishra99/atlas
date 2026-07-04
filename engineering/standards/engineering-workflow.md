# Engineering Workflow

Atlas follows documentation-first development. Engineering work flows from specification to implementation to review.

---

## Workflow Stages

```
Plan → Specify → Implement → Review → Document → Release
```

| Stage | Artifact | Location |
|-------|----------|----------|
| Plan | Sprint board, milestones | `docs/roadmap/`, `MILESTONES.md` |
| Specify | EWO | `engineering/ewos/` |
| Architect | ADR (when needed) | `adr/` |
| Implement | Code | `apps/`, `packages/` |
| Review | Engineering review | `engineering/reviews/` |
| Document | Handbook page, README | `apps/handbook/`, component READMEs |
| Record | Journal entry | `journal/` |

---

## EWO-Driven Development

1. **Create an EWO** before significant work begins.
2. **Read existing documentation** — ADRs, design language, sprint board.
3. **Implement** against acceptance criteria only.
4. **Verify** — typecheck, build, handbook validation.
5. **Write a review** when the EWO reaches Review status.
6. **Mark the EWO Complete** and update indexes.
7. **Journal** significant milestones.

---

## Agent and Human Collaboration

When using AI agents:

- Provide the EWO as the primary instruction source.
- Agents must read `docs/` and `adr/` before implementing.
- Agents must not invent architecture not covered by documentation.
- Completed agent work must be captured in EWOs and reviews, not only in chat.

---

## Quality Gates

No work is considered complete until:

- TypeScript compiles without errors
- Monorepo build passes
- Acceptance criteria are satisfied
- Documentation is updated
- Design system components are validated in the handbook

---

## Related Standards

- [Branching Strategy](./branching-strategy.md)
- [Code Review Process](./code-review-process.md)
- [Documentation Style](./documentation-style.md)
