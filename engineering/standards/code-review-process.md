# Code Review Process

Code review ensures Atlas maintains production quality as the codebase grows.

---

## When Review Is Required

Review is required for:

- All pull requests to `main`
- Design system component implementations
- Shared package API changes
- Handbook architecture changes
- EWO completion before status moves to Complete

---

## Reviewer Responsibilities

Reviewers verify:

1. **Scope** — Changes match the EWO or stated intent. No unrelated diffs.
2. **Architecture** — Follows ADRs and existing patterns.
3. **Design system** — Uses tokens, primitives, and frozen design language.
4. **TypeScript** — Strict types, no `any`, no disabled lint rules.
5. **Accessibility** — Semantic HTML, keyboard support, ARIA where needed.
6. **Documentation** — READMEs, handbook pages, and EWO records updated.
7. **Build** — Typecheck and build pass.

---

## Review Format

For EWO completion, file a formal review in `engineering/reviews/`.

For pull requests, use the PR description:

```markdown
## Summary
{What changed and why}

## EWO
{EWO-ID or N/A}

## Test Plan
- [ ] Typecheck passes
- [ ] Build passes
- [ ] Handbook validated
- [ ] {Specific verification steps}
```

---

## Design System Reviews

Design system components require additional checks:

- Exported through the correct public API
- Documented in component README
- Validated in the Atlas Handbook
- No hardcoded colors, spacing, or typography
- Server Components by default

---

## Approval Criteria

Approve when:

- All review checklist items pass
- No unresolved high-severity findings
- EWO acceptance criteria are met

Request changes when:

- Scope exceeds the EWO
- Architecture is invented without documentation
- Quality gates fail

---

## Related Standards

- [Engineering Workflow](./engineering-workflow.md)
- [Documentation Style](./documentation-style.md)
