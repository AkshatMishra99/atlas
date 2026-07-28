import {
  resolveAtlasEnvironment,
  validateAdminPlatformEnv,
} from '../index';
import { getRepositoryRoot, loadEnvFiles } from './load-env.mjs';

loadEnvFiles({ rootDirectory: getRepositoryRoot() });

const atlasEnvironment = resolveAtlasEnvironment();
const requireAuth =
  atlasEnvironment === 'production' || atlasEnvironment === 'staging';

validateAdminPlatformEnv({ requireAuth });

console.log(`Environment validation passed (${atlasEnvironment}).`);
