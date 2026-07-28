import type { ReactElement, ReactNode } from 'react';

import { Inline, Stack } from '@atlas/ui/layout';

import { AdminSidebar } from './admin-sidebar';
import { LogoutButton } from '../auth/logout-button';
import { AdminThemeToggle } from '../theme/admin-theme-toggle';

interface AdminHeaderProps {
  readonly userEmail: string;
  readonly userName: string;
}

export function AdminHeader({
  userEmail,
  userName,
}: AdminHeaderProps): ReactElement {
  return (
    <header className="border-b border-border-subtle bg-background-secondary px-6 py-4">
      <Inline align="center" className="w-full" justify="between">
        <Stack gap={1}>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-text-secondary">
            Project Atlas
          </p>
          <p className="text-sm font-semibold text-text-primary">
            Administration Platform
          </p>
        </Stack>

        <Inline align="center" gap={4}>
          <AdminThemeToggle />
          <Stack
            aria-label="Signed-in user"
            className="hidden text-right sm:block"
            gap={0}
          >
            <p className="text-sm font-medium text-text-primary">{userName}</p>
            <p className="text-xs text-text-secondary">{userEmail}</p>
          </Stack>
          <LogoutButton />
        </Inline>
      </Inline>
    </header>
  );
}

interface AdminShellProps {
  readonly children: ReactNode;
  readonly userEmail: string;
  readonly userName: string;
}

export function AdminShell({
  children,
  userEmail,
  userName,
}: AdminShellProps): ReactElement {
  return (
    <div className="flex min-h-screen bg-background-primary">
      <aside className="hidden w-64 shrink-0 border-r border-border-subtle bg-background-secondary px-4 py-6 lg:block">
        <Stack gap={6}>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-text-secondary">
              Navigation
            </p>
            <div className="mt-4">
              <AdminSidebar />
            </div>
          </div>
        </Stack>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader userEmail={userEmail} userName={userName} />
        <main className="flex-1 px-6 py-8">{children}</main>
      </div>
    </div>
  );
}
