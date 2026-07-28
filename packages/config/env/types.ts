export type AtlasEnvironment = 'development' | 'staging' | 'production' | 'test';

export interface DatabaseEnv {
  readonly url: string;
}

export interface AuthEnv {
  readonly secret: string;
  readonly baseUrl: string;
}

export interface AdminSeedEnv {
  readonly email: string;
  readonly password: string;
  readonly name: string;
}

export interface AdminPlatformEnv {
  readonly atlasEnv: AtlasEnvironment;
  readonly databaseUrl: string;
  readonly authSecret: string | undefined;
  readonly betterAuthUrl: string;
}

/** @deprecated Use profile-specific env types from validation helpers. */
export interface ServerEnv {
  readonly atlasEnv: AtlasEnvironment;
  readonly nodeEnv: 'development' | 'production' | 'test';
  readonly databaseUrl: string;
  readonly authSecret: string | undefined;
  readonly betterAuthUrl: string;
  readonly adminEmail: string | undefined;
  readonly adminPassword: string | undefined;
  readonly adminName: string | undefined;
}
