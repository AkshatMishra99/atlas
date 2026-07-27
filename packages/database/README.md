# @atlas/database

Shared database layer for Project Atlas.

## Responsibility

This package owns:

- Prisma schema and migrations (internal)
- Database configuration helpers
- Domain entities and service DTOs
- Repository interfaces and Prisma-backed implementations
- Domain services and application services

Applications must not import Prisma types or the Prisma client. Data access flows through application services backed by domain services and repositories.

## Environment

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | PostgreSQL connection string (Neon in production) |
| `AUTH_SECRET` | Reserved for future admin authentication |

Copy `.env.example` to `.env` at the repository root before running database commands locally.

## Commands

From the repository root:

```bash
pnpm --filter @atlas/database db:generate
pnpm --filter @atlas/database db:push
pnpm --filter @atlas/database db:migrate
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
