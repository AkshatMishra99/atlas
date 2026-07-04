# ADR-001

## Title

Adopt a Turborepo Monorepo Architecture

---

## Status

Accepted

---

## Context

Atlas contains multiple applications, shared UI components, configuration packages, documentation, and content.

Maintaining these independently would introduce duplication and inconsistent tooling.

---

## Decision

Adopt a Turborepo-based monorepo with shared packages.

Applications:

- web
- handbook

Shared Packages:

- ui
- config
- content
- types
- utils

---

## Alternatives Considered

- Multiple repositories
- Nx
- Plain npm workspaces

---

## Consequences

Positive:

- Shared tooling
- Faster builds
- Consistent architecture
- Easier package sharing

Negative:

- Increased repository complexity