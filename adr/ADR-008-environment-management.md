# ADR-008: Environment Management

**Status:**
Accepted

**Date:**
2026-07-28

---

## Context

Atlas runs across multiple applications, packages, and deployment targets. Environment variables were loaded ad hoc from `.env` and `.env.local`, with no validation, no staging/production conventions, and direct `process.env` access scattered across packages.

This made local setup inconsistent and increased the risk of misconfigured staging or production deployments.

---

## Decision

Implement centralized environment management in `@atlas/config/env`.

**Architecture**

1. Environment contracts are defined with Zod in `packages/config/env/validation/` using profile-specific helpers.
2. Environment resolution uses `ATLAS_ENV`, then `VERCEL_ENV`, then `NODE_ENV`.
3. File loading follows a predictable order from the repository root:
   - `.env`
   - `.env.local`
   - `.env.{environment}`
   - `.env.{environment}.local`
4. Process environment variables set by the shell or deployment platform always take precedence over files.
5. File parsing uses the `dotenv` package. Automated tests cover resolution order and validation profiles.
6. Applications and shared packages consume validated helpers (`getAuthEnv`, `getDatabaseEnv`, `parseAdminPlatformEnv`, `parseClientEnv`) instead of reading `process.env` directly.
7. Node scripts call `loadEnvFiles()` before validation or database operations.
8. `pnpm env:validate` validates the active environment locally and in CI.

**Templates**

Tracked example files document each environment:

- `.env.example`
- `.env.development.example`
- `.env.staging.example`
- `.env.production.example`

---

## Alternatives Considered

### Per-app `.env` management only

Rely on Next.js defaults without a shared contract.

Rejected because database scripts and shared packages also require environment access.

### Untyped environment helpers

Export constants without schema validation.

Rejected because invalid configuration would fail late and with poor diagnostics.

### Third-party env wrapper services

Use an external secrets manager SDK in application code.

Rejected for now to keep local development simple. Deployment platforms remain the source of truth for staging and production secrets.

---

## Consequences

### Positive

- Consistent dev, staging, and production configuration
- Early validation with actionable errors
- Single import surface for shared packages
- Turbo task cache keys include relevant environment variables

### Negative

- Shared packages must depend on `@atlas/config`
- Environment schema changes require updating example files and documentation

---

## References

- [`docs/environment.md`](../docs/environment.md)
- [`packages/config/env/`](../packages/config/env/)
- [`engineering/standards/environment-management.md`](../engineering/standards/environment-management.md)
- [ADR-002](./ADR-002-repository-structure.md)
