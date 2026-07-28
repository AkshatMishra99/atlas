export interface LoadEnvFilesOptions {
  readonly rootDirectory?: string;
}

export interface LoadEnvFilesResult {
  readonly atlasEnvironment: string;
  readonly loadedFrom: string;
}

export function loadEnvFiles(options?: LoadEnvFilesOptions): LoadEnvFilesResult;
export function ensureAtlasEnvLoaded(): void;
export function resetAtlasEnvLoaded(): void;
export function getRepositoryRoot(): string;
export function requireDatabaseUrl(): void;
