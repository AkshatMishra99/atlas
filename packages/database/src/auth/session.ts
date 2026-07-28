import { getAuth, type AuthSession } from './server';

export async function getSessionFromHeaders(
  requestHeaders: Headers,
): Promise<AuthSession | null> {
  return getAuth().api.getSession({
    headers: requestHeaders,
  });
}
