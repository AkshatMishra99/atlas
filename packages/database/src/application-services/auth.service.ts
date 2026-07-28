import { getAuth, type AuthSession } from '../auth/server';

export interface AuthApplicationService {
  getSession(requestHeaders: Headers): Promise<AuthSession | null>;
}

export class AuthApplicationServiceImpl implements AuthApplicationService {
  async getSession(requestHeaders: Headers): Promise<AuthSession | null> {
    return getAuth().api.getSession({
      headers: requestHeaders,
    });
  }
}

export const authApplicationService = new AuthApplicationServiceImpl();
