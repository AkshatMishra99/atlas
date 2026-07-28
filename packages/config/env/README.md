# Environment Configuration

Implementation of Atlas environment validation and loading.

**Canonical documentation:** [`docs/environment.md`](../../docs/environment.md)

## Usage

Validation is profile-based. Choose the helper that matches the operation:

```typescript
import {
  getAuthEnv,
  getDatabaseEnv,
  getAdminSeedEnv,
  parseAdminPlatformEnv,
  parseClientEnv,
  resolveAtlasEnvironment,
} from '@atlas/config/env';
```

Node scripts should load files first:

```javascript
import { loadEnvFiles } from '@atlas/config/env/load-env';

loadEnvFiles();
```

Validate the active environment:

```bash
pnpm env:validate
```

Run automated env tests:

```bash
pnpm --filter @atlas/config test
```

## Related Documentation

- [`docs/environment.md`](../../docs/environment.md)
- [Environment Management Standard](../../engineering/standards/environment-management.md)
- [ADR-008: Environment Management](../../adr/ADR-008-environment-management.md)
