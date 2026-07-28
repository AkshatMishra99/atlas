import { getAuth } from '@atlas/database/auth';
import { toNextJsHandler } from 'better-auth/next-js';

type AuthHandlers = ReturnType<typeof toNextJsHandler>;

let authHandlers: AuthHandlers | undefined;

function getAuthHandlers(): AuthHandlers {
  authHandlers ??= toNextJsHandler(getAuth());

  return authHandlers;
}

export function GET(request: Request): ReturnType<AuthHandlers['GET']> {
  return getAuthHandlers().GET(request);
}

export function POST(request: Request): ReturnType<AuthHandlers['POST']> {
  return getAuthHandlers().POST(request);
}
