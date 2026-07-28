import { redirect } from 'next/navigation';
import type { ReactElement } from 'react';

import { getServerSession } from '../lib/auth/session';

export const dynamic = 'force-dynamic';

export default async function RootPage(): Promise<ReactElement> {
  const session = await getServerSession();

  if (session) {
    redirect('/dashboard');
  }

  redirect('/login');
}
