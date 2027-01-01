# Atlas Documentation

> **Project Atlas v1.0**
>
> A modern engineering portfolio platform built using documentation-first development.

---

# Atlas

> Engineering a Personal Engineering Platform.

Atlas is a documentation-first engineering portfolio platform built to showcase software engineering, architecture, product thinking, and technical leadership.

---

## Vision

Atlas is not a traditional portfolio.

It is a living engineering platform that combines:

- Portfolio
- Technical Case Studies
- Resume
- Engineering Documentation
- Blog
- Career Timeline

into a single maintainable product.

---

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Turborepo
- shadcn/ui
- MDX
- Framer Motion

---

## Repository Structure

```
apps/
  web/          Public portfolio
  admin/        Internal CMS
  handbook/     Design system documentation
packages/
content/
docs/
engineering/
journal/
adr/
.cursor/
```

### Applications

| App | Responsibility |
|-----|----------------|
| `@atlas/web` | Public portfolio site |
| `@atlas/admin` | Internal CMS and portfolio platform administration |
| `@atlas/handbook` | Design system and component documentation |

### Workspace Packages

| Package | Responsibility |
|---------|----------------|
| `@atlas/ui` | Design system, layout primitives, and shared UI components |
| `@atlas/content` | Structured portfolio content consumed by the web application |
| `@atlas/database` | PostgreSQL access via Prisma, repositories, and database-backed services |
| `@atlas/config` | Shared Tailwind and build configuration |
| `@atlas/types` | Shared TypeScript types |

The portfolio application reads content through services and must not access the database directly. Database configuration, the Prisma client, repository implementations, and service interfaces live in `@atlas/database`.

---

## Getting Started

All commands for setup, development, quality gates, and database tasks are listed in [docs/commands.md](docs/commands.md).

Environment configuration is documented in [docs/environment.md](docs/environment.md).

Deploying to Vercel is covered step by step in [docs/deployment.md](docs/deployment.md).

---

## Documentation

Project documentation is available under:

```
docs/
```

---

## Status

Current Version

Atlas v1.0

Current Sprint

Sprint 1 — Foundation
---

> Documentation First.
>
> Architecture Before Code.
>
> Components Before Pages.
>
> Ship Quality.