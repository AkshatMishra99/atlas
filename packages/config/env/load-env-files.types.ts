export interface LoadEnvFilesOptions {
  readonly rootDirectory?: string;
}

export interface LoadEnvFilesResult {
  readonly atlasEnvironment: string;
  readonly loadedFrom: string;
}
