export interface DatabaseConfig {
  readonly url: string;
}

export function getDatabaseConfig(): DatabaseConfig {
  const url = process.env.DATABASE_URL;

  if (!url) {
    throw new Error('DATABASE_URL environment variable is not set');
  }

  return { url };
}

export interface AuthConfig {
  readonly secret: string | undefined;
}

export function getAuthConfig(): AuthConfig {
  return {
    secret: process.env.AUTH_SECRET,
  };
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}
