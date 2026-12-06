# Command Reference

Commands for installing, running, verifying, and maintaining Atlas. Run all commands from the repository root unless noted.

Environment variables are documented in [environment.md](./environment.md).

---

## Prerequisites

| Tool | Version | Source |
|------|---------|--------|
| Node.js | 22 | [`.nvmrc`](../.nvmrc) |
| pnpm | 10.13.1 | `packageManager` in [`package.json`](../package.json) |

```bash
nvm use                 # or: nvm install 22
corepack enable         # makes the pinned pnpm version available
```

---

## First-Time Setup

```bash
pnpm install                                   # install workspace dependencies
cp .env.development.example .env.local         # then fill in DATABASE_URL, AUTH_SECRET, etc.
pnpm env:validate                              # verify required environment variables
pnpm --filter @atlas/database db:generate      # generate Prisma Client
pnpm --filter @atlas/database db:push          # sync schema to the database (see warning below)
pnpm --filter @atlas/database db:seed-admin    # create the first admin (needs ADMIN_EMAIL, ADMIN_PASSWORD)
```

Skip the copy step if `.env.local` already exists, because it would overwrite your values. Env files live at the repository root and load in this order: `.env`, `.env.local`, `.env.<environment>`, `.env.<environment>.local`.

PowerShell equivalent for copying the env file:

```powershell
Copy-Item .env.development.example .env.local
```

---

## Running the Apps

| Command | What it runs | URL |
|---------|--------------|-----|
| `pnpm dev` | All apps in parallel | — |
| `pnpm --filter @atlas/web dev` | Public portfolio | http://localhost:3000 |
| `pnpm --filter @atlas/handbook dev` | Design system handbook | http://localhost:3001 |
| `pnpm --filter @atlas/admin dev` | Admin CMS | http://localhost:3002 |

Admin dashboard: http://localhost:3002/dashboard (sign in with the seeded admin account).

---

## Quality Gates

Run all four before closing an EWO or opening a PR.

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

Formatting:

```bash
pnpm format:check       # check only
pnpm format             # rewrite files
```

Single-package runs:

```bash
pnpm --filter @atlas/admin test
pnpm --filter @atlas/config test
pnpm --filter @atlas/ui test
pnpm --filter @atlas/admin typecheck
```

---

## Database (`@atlas/database`)

| Command | Purpose |
|---------|---------|
| `pnpm --filter @atlas/database db:generate` | Regenerate Prisma Client after editing `schema.prisma` |
| `pnpm --filter @atlas/database db:push` | Push the schema to the database without a migration |
| `pnpm --filter @atlas/database db:migrate` | Create and apply a migration (`prisma migrate dev`) |
| `pnpm --filter @atlas/database db:seed-admin` | Create the initial administrator |

Schema: [`packages/database/prisma/schema.prisma`](../packages/database/prisma/schema.prisma)

> **Warning:** Do not run `db:push` with `--accept-data-loss` without first inspecting existing rows. New required or unique columns (for example `Skill.slug`) may need a backfill first.

The database scripts load `DATABASE_URL` through the shared environment loader. To target a specific environment:

```powershell
$env:ATLAS_ENV = "staging"; pnpm --filter @atlas/database db:push
```

```bash
ATLAS_ENV=staging pnpm --filter @atlas/database db:push
```

---

## Maintenance

```bash
pnpm clean              # remove build outputs (turbo clean)
pnpm env:validate       # re-check environment configuration
```

---

## Windows Troubleshooting

**Prisma `EPERM` during `db:generate` or `build`.** The Prisma query engine DLL is locked by a running process. Stop the dev servers (and any Node processes holding the file), then regenerate:

```powershell
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
pnpm --filter @atlas/database db:generate
```

**Prisma `P1001` (database unreachable).** This is usually transient with Neon. Check that `DATABASE_URL` is correct and retry before changing any configuration.
