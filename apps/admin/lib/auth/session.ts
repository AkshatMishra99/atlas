import { headers } from 'next/headers';

import { isAuthConfigured } from '@atlas/config/env';

import { authApplicationService } from '@atlas/database';
import type { AuthSession } from '@atlas/database/auth';

export async function getServerSession(): Promise<AuthSession | null> {
  if (!isAuthConfigured()) {
    return null;
  }

  const requestHeaders = await headers();

  return authApplicationService.getSession(requestHeaders);
}
