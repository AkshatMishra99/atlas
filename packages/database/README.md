# @atlas/database

Shared database layer for Project Atlas.

## Responsibility

This package owns:

- Prisma schema and migrations (internal)
- Repository interfaces and Prisma-backed implementations
- Domain services and application services

Applications must not import Prisma types or the Prisma client. Data access flows through application services backed by domain services and repositories.

Environment configuration is centralized in `@atlas/config/env`. See **[`docs/environment.md`](../../docs/environment.md)** for setup and variable reference.

## Commands

From the repository root:

```bash
pnpm env:validate
pnpm --filter @atlas/database db:generate
pnpm --filter @atlas/database db:push
pnpm --filter @atlas/database db:migrate
pnpm --filter @atlas/database db:seed-admin
```

## Architecture

```
UI / App Layer
      ↓
Application Services  (orchestration, slug generation, future revalidation)
      ↓
Domain Services       (entity-level operations)
      ↓
Repository Interfaces (injected Prisma implementations)
      ↓
Prisma Client         (internal only)
      ↓
PostgreSQL
```

### Public API

Consumers import domain entities, DTOs (`CreateProjectInput`, `UpdateProjectInput`, etc.), and application service interfaces from `@atlas/database`.

Prisma is an implementation detail confined to `repositories/prisma/` and `mappers/`.

Static content services in `@atlas/web` implement the same application service interfaces using `@atlas/content` until the portfolio migration is complete.
