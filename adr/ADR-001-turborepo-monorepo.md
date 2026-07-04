# ADR-001: Adopt a Turborepo Monorepo Architecture

**Status:**
Accepted

**Date:**
2026-07-03

---

## Context

Atlas contains multiple applications, shared UI components, configuration packages, documentation, and structured content. Maintaining these as independent repositories or loosely coupled packages would introduce duplicated tooling, inconsistent build pipelines, and fragmented dependency management.

A unified repository strategy is required to support documentation-first development, shared design system packages, and coordinated releases across applications.

---

## Decision

Adopt a **Turborepo-based monorepo** with pnpm workspaces.

**Applications**

- `apps/web` — Portfolio and product application
- `apps/handbook` — Design system and engineering documentation

**Shared packages**

- `@atlas/ui` — Design system components, tokens, theme, and fonts
- `@atlas/config` — Shared Tailwind and toolchain configuration
- `@atlas/content` — Structured content layer
- `@atlas/types` — Shared TypeScript types
- `@atlas/utils` — Shared utilities

Turborepo orchestrates `build`, `dev`, `lint`, `typecheck`, and `test` tasks across the workspace.

---

## Alternatives Considered

### Multiple repositories

Separate repositories per application and package.

Rejected because shared package development, cross-package refactors, and documentation alignment would require excessive coordination overhead for a solo engineering platform.

### Nx

Monorepo tooling with integrated generators and task graph support.

Rejected to minimize tooling complexity at the foundation stage. Turborepo provides sufficient task orchestration with a smaller surface area.

### Plain pnpm workspaces without Turborepo

Workspace linking without a task runner.

Rejected because build caching, parallel execution, and consistent pipeline definitions are required as the monorepo grows.

---

## Consequences

### Positive

- Shared tooling and TypeScript configuration across packages
- Faster builds through Turborepo caching
- Consistent architecture for applications and packages
- Simplified local development with workspace dependencies

### Negative

- Increased initial repository complexity
- Requires discipline around package boundaries and public APIs

---

## References

- [`package.json`](../package.json)
- [`pnpm-workspace.yaml`](../pnpm-workspace.yaml)
- [`turbo.json`](../turbo.json)
- [ADR-002](./ADR-002-repository-structure.md)
