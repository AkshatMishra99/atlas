export {
  loadEnvFiles,
  getRepositoryRoot,
  requireDatabaseUrl,
} from '../../config/env/scripts/load-env.mjs';

/** @deprecated Use loadEnvFiles from @atlas/config/env */
export { loadEnvFiles as loadDatabaseEnv } from '../../config/env/scripts/load-env.mjs';
