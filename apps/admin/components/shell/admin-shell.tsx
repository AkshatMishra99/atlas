import type { ReactElement, ReactNode } from 'react';

import { Inline, Stack } from '@atlas/ui/layout';

import { AdminBrand } from './admin-brand';
import { AdminMobileNav } from './admin-mobile-nav';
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
    <header className="sticky top-0 z-30 border-b border-border-subtle bg-background-primary/85 px-4 py-3 backdrop-blur-md sm:px-6">
      <Inline align="center" className="w-full" justify="between">
        <div className="flex items-center gap-2 lg:hidden">
          <AdminMobileNav />
          <AdminBrand />
        </div>
        <span aria-hidden="true" className="hidden lg:block" />

        <Inline align="center" gap={3}>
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
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 border-r border-border-subtle bg-background-secondary px-3 py-5 lg:block">
        <Stack gap={6}>
          <div className="px-3">
            <AdminBrand />
          </div>
          <AdminSidebar />
        </Stack>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader userEmail={userEmail} userName={userName} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}
