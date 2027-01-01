# Environment Configuration

Canonical reference for configuring Project Atlas across development, staging, and production.

Environment contracts are validated in `@atlas/config/env`. Applications and shared packages must consume that module instead of reading `process.env` directly.

---

## Environment Variable Reference

Atlas recognizes four environments:

| Value | Typical use | How it is resolved |
|-------|-------------|--------------------|
| `development` | Local development | Default when unset |
| `staging` | Preview / pre-production | `ATLAS_ENV=staging` or `VERCEL_ENV=preview` |
| `production` | Live deployments | `ATLAS_ENV=production` or `VERCEL_ENV=production` |
| `test` | Automated tests | `NODE_ENV=test` or `ATLAS_ENV=test` |

Resolution precedence:

1. `ATLAS_ENV`
2. `VERCEL_ENV`
3. `NODE_ENV`
4. `development`

### Core variables

| Variable | Description |
|----------|-------------|
| `ATLAS_ENV` | Explicit environment override (`development`, `staging`, `production`, `test`) |
| `NODE_ENV` | Node runtime mode. Used as a fallback when `ATLAS_ENV` is unset |
| `VERCEL_ENV` | Vercel deployment target (`development`, `preview`, `production`). Maps preview deployments to Atlas staging |
| `DATABASE_URL` | PostgreSQL connection string (`postgresql://` or `postgres://`) |
| `AUTH_SECRET` | Better Auth signing secret for admin sessions |
| `BETTER_AUTH_SECRET` | Alias for `AUTH_SECRET` |
| `BETTER_AUTH_URL` | Public base URL for the admin application |
| `ADMIN_URL` | Alias for `BETTER_AUTH_URL` |
| `PORTFOLIO_URL` | Public base URL of the portfolio (web). The admin calls `<PORTFOLIO_URL>/api/revalidate` after content changes |
| `REVALIDATE_SECRET` | Shared secret for portfolio revalidation. Set the same value in web and admin |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob read-write token for admin uploads. The store must have **public** access |
| `SITE_URL` | Public URL of the portfolio, for canonical links, the sitemap, robots.txt and link previews. Falls back to the Vercel production domain |

### Seed-only variables

Used when creating the first administrator account. Not required at runtime after seeding.

| Variable | Description |
|----------|-------------|
| `ADMIN_EMAIL` | Initial administrator email |
| `ADMIN_PASSWORD` | Initial administrator password (minimum 8 characters) |
| `ADMIN_NAME` | Optional administrator display name (defaults to `Administrator`) |

### Example templates

Tracked templates live at the repository root:

| File | Purpose |
|------|---------|
| [`.env.example`](../.env.example) | Master variable reference |
| [`.env.development.example`](../.env.development.example) | Local development defaults |
| [`.env.staging.example`](../.env.staging.example) | Staging deployment template |
| [`.env.production.example`](../.env.production.example) | Production deployment template |

---

## Required vs. Optional Variables

Requirements depend on the resolved Atlas environment and the operation being performed.

| Variable | Development | Staging | Production | Test | Notes |
|----------|:-------------:|:-------:|:----------:|:----:|-------|
| `DATABASE_URL` | Required | Required | Required | Optional | Required for database scripts and admin runtime |
| `AUTH_SECRET` | Required* | Required | Required | Optional | Minimum 32 characters in staging and production |
| `BETTER_AUTH_URL` / `ADMIN_URL` | Optional | Required | Required | Optional | Defaults to `http://localhost:3002` in development |
| `ATLAS_ENV` | Optional | Recommended | Recommended | Optional | Set explicitly when platform defaults are insufficient |
| `PORTFOLIO_URL` | Optional | Required | Required | Optional | Admin only. Without it, admin changes reach the portfolio within an hour |
| `REVALIDATE_SECRET` | Optional | Required | Required | Optional | Web and admin. Without it, revalidation is off and the portfolio rebuilds hourly |
| `SITE_URL` | Optional | Optional | Recommended | Optional | Web only. Set once a custom domain is live |
| `BLOB_READ_WRITE_TOKEN` | Optional | Required | Required | Optional | Admin only. Without it, uploads are off and fields accept pasted URLs only. Vercel adds it when the Blob store is connected to the admin project |
| `ADMIN_EMAIL` | Seed only | Seed only | Seed only | — | Required only for `db:seed-admin` |
| `ADMIN_PASSWORD` | Seed only | Seed only | Seed only | — | Required only for `db:seed-admin` |
| `ADMIN_NAME` | Optional | Optional | Optional | — | Seed only |

\*Required when running the admin application or validating with `pnpm env:validate`.

Validate the active configuration at any time:

```bash
pnpm env:validate
```

---

## Local Development Setup

1. Copy the development template to `.env`:

```bash
cp .env.development.example .env
```

2. Add machine-specific overrides to `.env.local` if needed. This file is gitignored and takes precedence over `.env`.

3. Optionally add environment-specific files:

- `.env.development`
- `.env.development.local`

4. Validate:

```bash
pnpm env:validate
```

5. Apply the database schema and seed the administrator when setting up admin for the first time:

```bash
pnpm --filter @atlas/database db:push
pnpm --filter @atlas/database db:seed-admin
```

### Local application ports

| Application | Default URL |
|-------------|-------------|
| Portfolio (`@atlas/web`) | `http://localhost:3003` |
| Handbook (`@atlas/handbook`) | `http://localhost:3001` |
| Admin (`@atlas/admin`) | `http://localhost:3002` |

Set `BETTER_AUTH_URL=http://localhost:3002` for local admin development.

The admin application loads environment files from the **repository root** (not `apps/admin/`). Keep `.env` and `.env.local` at the monorepo root so all applications share the same configuration.

### File loading order

From the repository root, Atlas loads files in this order:

1. `.env`
2. `.env.local`
3. `.env.{ATLAS_ENV}`
4. `.env.{ATLAS_ENV}.local`

Variables already present in the process environment (shell, CI, deployment platform) always win over file values.

---

## Staging Setup

Staging represents pre-production validation: preview deployments, integration testing, and content review before production release.

1. Create an isolated PostgreSQL database (for example, a Neon branch or separate Railway Postgres instance).

2. Configure variables in the deployment platform using [`.env.staging.example`](../.env.staging.example) as a guide.

3. Set at minimum:

```env
ATLAS_ENV=staging
DATABASE_URL=postgresql://...
AUTH_SECRET=<at-least-32-characters>
BETTER_AUTH_URL=https://admin-staging.example.com
```

4. Run database migrations against the staging database before deploying application changes.

5. Seed the administrator once per staging environment:

```bash
pnpm --filter @atlas/database db:seed-admin
```

Do not run the seed script on every deploy. Staging should reuse persistent data between deployments unless intentionally reset.

6. Validate before promoting changes:

```bash
pnpm env:validate
```

On Vercel, preview deployments map automatically to Atlas staging through `VERCEL_ENV=preview`. Set `ATLAS_ENV=staging` explicitly if you need Atlas staging semantics on a non-Vercel host.

---

## Production Setup

1. Create a dedicated production PostgreSQL instance with backups enabled.

2. Configure variables in the deployment platform using [`.env.production.example`](../.env.production.example) as a guide.

3. Set at minimum:

```env
ATLAS_ENV=production
DATABASE_URL=postgresql://...
AUTH_SECRET=<at-least-32-characters>
BETTER_AUTH_URL=https://admin.example.com
```

4. Apply migrations through your release process. Do not run destructive schema commands directly against production without review.

5. Seed the administrator once when first provisioning the environment.

6. Validate in CI before deploy when possible:

```bash
pnpm env:validate
```

Never commit production secrets to the repository. Production values belong only in the deployment platform or approved secrets storage.

---

## Secret Rotation Guidance

### `AUTH_SECRET`

Used to sign admin session tokens through Better Auth.

1. Generate a new secret of at least 32 characters.
2. Update the value in the deployment platform for the target environment.
3. Redeploy the admin application.
4. Existing sessions will be invalidated. All administrators must sign in again.

Rotate `AUTH_SECRET` if compromise is suspected or on a regular schedule defined by your security policy.

### `DATABASE_URL`

Contains database credentials.

1. Create new database credentials in your provider (for example, Neon role rotation).
2. Update `DATABASE_URL` in the deployment platform.
3. Redeploy affected services.
4. Revoke the previous credentials after confirming connectivity.

Prefer connection pooler URLs for serverless deployments.

### Administrator credentials

`ADMIN_EMAIL` and `ADMIN_PASSWORD` are used only by the seed script. They are not runtime authentication configuration after the initial account exists.

To change the administrator password in a live environment, use the future admin account management flow or rotate credentials directly in the database through an approved operational procedure. Do not re-run the seed script against environments that already have users.

### Rotation checklist

- [ ] Generate new secret or credential
- [ ] Update deployment platform variable
- [ ] Redeploy affected applications
- [ ] Verify admin sign-in and database connectivity
- [ ] Revoke old credentials
- [ ] Document the rotation date and operator

---

## Deployment Provider Notes

Atlas applications are standard Next.js App Router projects. Environment variables configured in the platform are injected at runtime and take precedence over committed files.

### Vercel

Step-by-step setup for both projects is in [deployment.md](./deployment.md).

Recommended for `@atlas/web`, `@atlas/handbook`, and `@atlas/admin`.

| Setting | Recommendation |
|---------|----------------|
| Production | Set variables on the Production environment |
| Preview | Set variables on the Preview environment for staging |
| Development | Use local `.env` files; Vercel CLI pulls remote vars when needed |

Notes:

- `VERCEL_ENV=preview` maps to Atlas `staging`.
- `VERCEL_ENV=production` maps to Atlas `production`.
- Set `BETTER_AUTH_URL` to the deployed admin URL for each environment.
- Use separate `DATABASE_URL` values for preview and production.

Example project mapping:

| Vercel project | Application | Port (local) |
|----------------|-------------|--------------|
| `atlas-web` | `@atlas/web` | 3003 |
| `atlas-handbook` | `@atlas/handbook` | 3001 |
| `atlas-admin` | `@atlas/admin` | 3002 |

### Railway

Suitable for hosting PostgreSQL and optionally the admin application.

1. Create a PostgreSQL service and copy the connection string to `DATABASE_URL`.
2. Deploy the admin app as a separate service from `apps/admin`.
3. Set environment variables in the Railway service settings.
4. Set `BETTER_AUTH_URL` to the public Railway URL assigned to the admin service.

Use separate Railway environments or projects for staging and production.

### Docker

When running Atlas in containers, inject environment variables at runtime. Do not bake secrets into images.

Example `docker run` flags:

```bash
docker run \
  -e ATLAS_ENV=production \
  -e DATABASE_URL="postgresql://..." \
  -e AUTH_SECRET="..." \
  -e BETTER_AUTH_URL="https://admin.example.com" \
  atlas-admin
```

For local Docker Compose development, use an `.env` file referenced by `env_file` and keep secrets out of version control.

### Neon (PostgreSQL)

Recommended database provider for Atlas.

- Use separate Neon branches or projects for staging and production.
- Prefer pooled connection strings for serverless deployments.
- Apply schema changes with:

```bash
pnpm --filter @atlas/database db:push
# or
pnpm --filter @atlas/database db:migrate
```

Run database commands with the target environment's `DATABASE_URL` exported in the shell or loaded from the appropriate `.env` file.

---

## Developer API

Environment configuration is split by runtime concern:

| Profile | Helper | Use when |
|---------|--------|----------|
| Database | `parseDatabaseEnv`, `getDatabaseEnv` | Prisma scripts, database tooling |
| Authentication | `parseAuthEnv`, `getAuthEnv`, `isAuthConfigured` | Admin auth runtime |
| Admin seed | `parseAdminSeedEnv`, `getAdminSeedEnv` | `db:seed-admin` only |
| Admin platform | `parseAdminPlatformEnv`, `validateAdminPlatformEnv` | Admin app startup and `pnpm env:validate` |
| Client (public) | `parseClientEnv`, `getPublicEnvSnapshot` | Browser-safe `NEXT_PUBLIC_*` variables |

Import validated configuration in application code:

```typescript
import {
  getAuthEnv,
  getDatabaseEnv,
  isAuthConfigured,
  parseAdminPlatformEnv,
} from '@atlas/config/env';
```

Browser-safe configuration must use the client helpers and `NEXT_PUBLIC_` prefixes only:

```typescript
import { parseClientEnv } from '@atlas/config/env';
```

Load files in Node scripts before validation:

```javascript
import { loadEnvFiles } from '@atlas/config/env/load-env';

loadEnvFiles();
```

File parsing uses the [`dotenv`](https://github.com/motdotla/dotenv) package. Shell and platform variables always override file values.

Automated coverage lives in `@atlas/config` (`pnpm --filter @atlas/config test`).

---

## Related Documentation

- [`@atlas/config/env`](../packages/config/env/) — implementation and validation schema
- [Environment Management Standard](../engineering/standards/environment-management.md) — engineering rules for consuming configuration
- [ADR-008: Environment Management](../adr/ADR-008-environment-management.md) — architectural decision
