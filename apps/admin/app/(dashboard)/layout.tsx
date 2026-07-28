import { redirect } from 'next/navigation';
import type { ReactElement, ReactNode } from 'react';

import { AdminShell } from '../../components/shell/admin-shell';
import { getServerSession } from '../../lib/auth/session';

export const dynamic = 'force-dynamic';

export default async function DashboardLayout({
  children,
}: {
  readonly children: ReactNode;
}): Promise<ReactElement> {
  const session = await getServerSession();

  if (!session) {
    redirect('/login');
  }

  return (
    <AdminShell
      userEmail={session.user.email}
      userName={session.user.name}
    >
      {children}
    </AdminShell>
  );
}
