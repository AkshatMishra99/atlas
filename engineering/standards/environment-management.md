# Environment Management

Engineering rules for environment configuration in Project Atlas.

Operational setup, variable reference, and deployment guidance live in the canonical document: **[`docs/environment.md`](../../docs/environment.md)**.

---

## Principles

1. **Single source of truth** — Environment contracts live in `@atlas/config/env`. Operational documentation lives in `docs/environment.md`.
2. **Validate early** — Invalid configuration must fail with actionable errors.
3. **Platform overrides files** — Deployment platform variables beat committed files.
4. **Never commit secrets** — Only `.env.example` and `.env.*.example` files are tracked.

---

## Application Access

Applications and packages must not read `process.env` directly for shared configuration. Import from `@atlas/config/env` instead.

Use the validation profile that matches the operation:

- Database scripts: `parseDatabaseEnv` / `getDatabaseEnv`
- Authentication runtime: `parseAuthEnv` / `isAuthConfigured`
- Admin seed script: `parseAdminSeedEnv` / `getAdminSeedEnv`
- Admin platform validation: `parseAdminPlatformEnv` / `validateAdminPlatformEnv`
- Browser-safe configuration: `parseClientEnv` / `getPublicEnvSnapshot` (`NEXT_PUBLIC_*` only)

Database scripts must call `loadEnvFiles()` before accessing environment variables.

Validate configuration locally and in CI:

```bash
pnpm env:validate
```

---

## References

- [`docs/environment.md`](../../docs/environment.md)
- [`@atlas/config/env`](../../packages/config/env/)
- [ADR-008: Environment Management](../../adr/ADR-008-environment-management.md)
